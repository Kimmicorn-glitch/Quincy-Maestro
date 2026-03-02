import Stripe from "stripe";
import { env } from "@/lib/env";

export const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20"
});

export const planToPriceId = {
  MAESTRO: env.STRIPE_PRICE_MAESTRO_ZAR,
  PLATINUM_MAESTRO: env.STRIPE_PRICE_PLATINUM_ZAR
} as const;
