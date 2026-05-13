import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getServerSupabase } from "@/lib/supabase";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Supervisor",
  description: "Aggregierte KPI-Sicht für externe Aufsicht (BW).",
  robots: { index: false, follow: false },
};

export default async function SupervisorPage() {
  // BW-only route. We gate on the middleware skin header.
  const h = await headers();
  if (h.get("x-academy-skin") !== "bw") redirect("/");

  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/supervisor");

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <span className="text-xs uppercase tracking-widest text-mute">BW-Aufsicht</span>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Supervisor-Dashboard</h1>
      <p className="mt-2 text-mute text-sm">
        Anonymisierte Kohorten-KPIs (Aggregation ab Gruppengröße ≥ 5). Jeder Zugriff
        wird in <code className="font-mono">academy_audit_log</code> protokolliert.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Aktive Kohorten</div>
          <div className="mt-3 text-3xl font-semibold">—</div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Bestehensquote (rolling)</div>
          <div className="mt-3 text-3xl font-semibold">—</div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Compliance-Lücken</div>
          <div className="mt-3 text-3xl font-semibold">—</div>
        </Card>
      </div>
    </section>
  );
}
