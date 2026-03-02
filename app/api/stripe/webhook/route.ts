import { NextResponse } from "next/server";
import { PlanType, SubscriptionStatus } from "@prisma/client";
import Stripe from "stripe";
import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { mapStripeStatus, resolvePlanFromPrice } from "@/services/subscription-service";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, env.STRIPE_WEBHOOK_SECRET);
    } catch {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;

      if (userId && session.customer) {
        await prisma.subscription.upsert({
          where: { userId },
          update: {
            stripeCustomerId: String(session.customer)
          },
          create: {
            userId,
            stripeCustomerId: String(session.customer)
          }
        });
      }
    }

    if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated") {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId = String(subscription.customer);
      const priceId = subscription.items.data[0]?.price?.id;

      await prisma.subscription.updateMany({
        where: { stripeCustomerId: customerId },
        data: {
          stripeSubscriptionId: subscription.id,
          stripePriceId: priceId,
          status: mapStripeStatus(subscription.status),
          plan: resolvePlanFromPrice(priceId),
          currentPeriodEnd: new Date(subscription.current_period_end * 1000),
          cancelAtPeriodEnd: subscription.cancel_at_period_end
        }
      });
    }

    if (event.type === "customer.subscription.deleted") {
      const subscription = event.data.object as Stripe.Subscription;
      await prisma.subscription.updateMany({
        where: { stripeSubscriptionId: subscription.id },
        data: {
          plan: PlanType.FREE,
          status: SubscriptionStatus.CANCELED,
          cancelAtPeriodEnd: false
        }
      });
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook handling failed" }, { status: 500 });
  }
}
