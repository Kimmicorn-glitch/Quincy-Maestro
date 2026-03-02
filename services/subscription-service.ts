import { PlanType, SubscriptionStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export function mapStripeStatus(status: string): SubscriptionStatus {
  switch (status) {
    case "active":
      return SubscriptionStatus.ACTIVE;
    case "canceled":
      return SubscriptionStatus.CANCELED;
    case "incomplete":
      return SubscriptionStatus.INCOMPLETE;
    case "past_due":
      return SubscriptionStatus.PAST_DUE;
    case "trialing":
      return SubscriptionStatus.TRIALING;
    default:
      return SubscriptionStatus.UNPAID;
  }
}

export function resolvePlanFromPrice(priceId: string | null | undefined): PlanType {
  if (!priceId) return PlanType.FREE;
  if (priceId === process.env.STRIPE_PRICE_MAESTRO_ZAR) return PlanType.MAESTRO;
  if (priceId === process.env.STRIPE_PRICE_PLATINUM_ZAR) return PlanType.PLATINUM_MAESTRO;
  return PlanType.FREE;
}

export async function getUserPlan(userId: string): Promise<PlanType> {
  const sub = await prisma.subscription.findUnique({ where: { userId } });
  return sub?.plan ?? PlanType.FREE;
}
