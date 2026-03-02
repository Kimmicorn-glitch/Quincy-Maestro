import { redirect } from "next/navigation";
import { PlanType } from "@prisma/client";
import { getAuthSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function PlatinumControlPage() {
  const session = await getAuthSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.plan !== PlanType.PLATINUM_MAESTRO) {
    redirect("/dashboard");
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <div className="glass rounded-2xl p-8">
        <h1 className="font-display text-4xl">Platinum Maestro Control</h1>
        <p className="mt-3 text-sm text-platinum/75">
          Advanced control panel unlocked: premium transition depth, priority AI execution lanes, and expanded
          orchestration context.
        </p>
      </div>
    </section>
  );
}
