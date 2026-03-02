import { z } from "zod";

const optionalString = z.preprocess((value) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }
  return value;
}, z.string().optional());

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().url(),
  NEXTAUTH_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(16),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  EMAIL_SERVER_HOST: optionalString,
  EMAIL_SERVER_PORT: optionalString,
  EMAIL_SERVER_USER: optionalString,
  EMAIL_SERVER_PASSWORD: optionalString,
  EMAIL_FROM: optionalString,
  STRIPE_SECRET_KEY: z.string().min(1),
  STRIPE_WEBHOOK_SECRET: z.string().min(1),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().min(1),
  STRIPE_PRICE_MAESTRO_ZAR: z.string().min(1),
  STRIPE_PRICE_PLATINUM_ZAR: z.string().min(1),
  STRIPE_BILLING_PORTAL_RETURN_URL: z.string().url(),
  OPENAI_API_KEY: z.string().min(1),
  OPENAI_MODEL: z.string().default("gpt-4.1-mini")
});

const developmentFallbacks = {
  DATABASE_URL: "postgresql://placeholder:placeholder@localhost:5432/quincy_maestro?schema=public",
  NEXTAUTH_URL: "http://localhost:3000",
  NEXTAUTH_SECRET: "dev-secret-dev-secret-dev-secret-1234",
  GOOGLE_CLIENT_ID: "placeholder",
  GOOGLE_CLIENT_SECRET: "placeholder",
  STRIPE_SECRET_KEY: "sk_test_placeholder",
  STRIPE_WEBHOOK_SECRET: "whsec_placeholder",
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: "pk_test_placeholder",
  STRIPE_PRICE_MAESTRO_ZAR: "price_placeholder_maestro",
  STRIPE_PRICE_PLATINUM_ZAR: "price_placeholder_platinum",
  STRIPE_BILLING_PORTAL_RETURN_URL: "http://localhost:3000/dashboard",
  OPENAI_API_KEY: "sk-placeholder"
};

const sourceEnv =
  process.env.NODE_ENV === "production"
    ? process.env
    : {
        ...developmentFallbacks,
        ...process.env
      };

export const env = envSchema.parse(sourceEnv);
