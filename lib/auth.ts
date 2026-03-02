import { PrismaAdapter } from "@auth/prisma-adapter";
import { PlanType, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import EmailProvider from "next-auth/providers/email";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";

const useEmailProvider =
  Boolean(env.EMAIL_SERVER_HOST) &&
  Boolean(env.EMAIL_SERVER_PORT) &&
  Boolean(env.EMAIL_SERVER_USER) &&
  Boolean(env.EMAIL_SERVER_PASSWORD) &&
  Boolean(env.EMAIL_FROM);

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login"
  },
  providers: [
    GoogleProvider({
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET
    }),
    ...(useEmailProvider
      ? [
          EmailProvider({
            server: {
              host: env.EMAIL_SERVER_HOST,
              port: Number(env.EMAIL_SERVER_PORT),
              auth: {
                user: env.EMAIL_SERVER_USER,
                pass: env.EMAIL_SERVER_PASSWORD
              }
            },
            from: env.EMAIL_FROM
          })
        ]
      : []),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
          include: { subscription: true }
        });

        if (!user?.passwordHash) {
          return null;
        }

        const valid = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!valid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          plan: user.subscription?.plan ?? PlanType.FREE
        };
      }
    })
  ],
  callbacks: {
    async signIn({ user }) {
      if (!user.email || !user.id) {
        return false;
      }

      await prisma.subscription.upsert({
        where: { userId: user.id },
        update: {},
        create: {
          userId: user.id,
          plan: PlanType.FREE
        }
      });

      return true;
    },
    async jwt({ token }) {
      if (!token.sub) {
        return token;
      }

      const user = await prisma.user.findUnique({
        where: { id: token.sub },
        include: { subscription: true }
      });

      token.role = user?.role ?? UserRole.USER;
      token.plan = user?.subscription?.plan ?? PlanType.FREE;

      return token;
    },
    async session({ session, token }) {
      if (!session.user || !token.sub) {
        return session;
      }

      session.user.id = token.sub;
      session.user.role = token.role ?? UserRole.USER;
      session.user.plan = token.plan ?? PlanType.FREE;
      return session;
    }
  }
};

export const getAuthSession = () => getServerSession(authOptions);
