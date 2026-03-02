import { redirect } from "next/navigation";
import { PlanType } from "@prisma/client";
import { DjPortal } from "@/components/dashboard/dj-portal";
import { getAuthSession } from "@/lib/auth";
import { isNoDbMode } from "@/lib/runtime-mode";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  if (isNoDbMode) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="glass-soft mb-4 rounded-xl p-3 text-sm text-platinum/75">
          Running in local no-database mode. Portal features are available without account login.
        </div>
        <DjPortal plan={PlanType.FREE} />
      </section>
    );
  }

  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <DjPortal plan={session.user.plan} />
    </section>
  );
}
