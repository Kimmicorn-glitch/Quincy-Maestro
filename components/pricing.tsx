"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Free",
    plan: "FREE",
    price: "R0",
    features: ["Ads enabled", "Standard AI playlists", "Basic voice companion"]
  },
  {
    name: "Maestro",
    plan: "MAESTRO",
    price: "R149 / month",
    features: ["No ads", "Enhanced AI quality", "Longer session context"]
  },
  {
    name: "Platinum Maestro",
    plan: "PLATINUM_MAESTRO",
    price: "R299 / month",
    features: ["Priority AI", "Advanced DJ control", "Premium support lane"]
  }
] as const;

export function Pricing() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  async function startCheckout(plan: "MAESTRO" | "PLATINUM_MAESTRO") {
    if (!session) {
      router.push("/login");
      return;
    }

    setLoadingPlan(plan);
    const res = await fetch("/api/stripe/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan })
    });

    const data = (await res.json()) as { url?: string; error?: string };
    if (data.url) {
      window.location.href = data.url;
      return;
    }

    setLoadingPlan(null);
  }

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 pb-24">
      <div className="mb-10 text-center">
        <h2 className="font-display text-4xl">Pricing in South African Rand</h2>
        <p className="mt-3 text-platinum/70">Choose your Maestro tier and elevate your performance stack.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {tiers.map((tier) => (
          <div key={tier.name} className="glass rounded-2xl p-6">
            <h3 className="font-display text-3xl text-platinum">{tier.name}</h3>
            <p className="mt-2 text-gold">{tier.price}</p>
            <ul className="mt-5 space-y-2 text-sm text-platinum/80">
              {tier.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <div className="mt-8">
              {tier.plan === "FREE" ? (
                <Button variant="ghost" className="w-full">
                  Included
                </Button>
              ) : (
                <Button
                  className="w-full"
                  onClick={() => startCheckout(tier.plan)}
                  disabled={loadingPlan === tier.plan}
                >
                  {loadingPlan === tier.plan ? "Redirecting..." : `Select ${tier.name}`}
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
