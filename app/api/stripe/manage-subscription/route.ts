import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST() {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const sub = await prisma.subscription.findUnique({
      where: { userId: session.user.id }
    });

    if (!sub?.stripeCustomerId) {
      return NextResponse.json({ error: "No billing profile" }, { status: 404 });
    }

    const portal = await stripe.billingPortal.sessions.create({
      customer: sub.stripeCustomerId,
      return_url: env.STRIPE_BILLING_PORTAL_RETURN_URL
    });

    return NextResponse.json({ url: portal.url });
  } catch {
    return NextResponse.json({ error: "Failed to open billing portal" }, { status: 500 });
  }
}
