import type { PlanType, UserRole } from "@prisma/client";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      plan: PlanType;
    } & DefaultSession["user"];
  }

  interface User {
    role?: UserRole;
    plan?: PlanType;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sub?: string;
    role?: UserRole;
    plan?: PlanType;
  }
}
