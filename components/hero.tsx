import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20">
      <div className="mx-auto max-w-5xl text-center reveal">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold/90">AI-Powered DJ Command Center</p>
        <h1 className="mx-auto max-w-4xl font-display text-5xl font-semibold leading-tight md:text-7xl">
          Conduct Every Set with <span className="gradient-text">Quincy Maestro AI</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-platinum/75 md:text-lg">
          Generate mood-aware playlists, speak directly to your AI voice companion, and unlock advanced performance control with premium subscriptions.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/dashboard">
            <Button className="min-w-[180px]">Launch DJ Portal</Button>
          </Link>
          <Link href="#pricing">
            <Button variant="ghost" className="min-w-[180px]">
              View Pricing (ZAR)
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
