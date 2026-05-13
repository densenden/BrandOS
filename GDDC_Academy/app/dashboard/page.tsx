import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getOwnParticipant, listOwnEnrollments } from "@/lib/data";
import { getMyCertificates } from "@/lib/academy";
import { Card, EmptyState } from "@/components/ui/Card";
import { ProgressBar } from "@/components/participant/ProgressBar";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dein persönlicher Lern-Hub.",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const me = await getOwnParticipant();
  if (!me) redirect("/login?next=/dashboard");

  const [enrollments, certificates] = await Promise.all([
    listOwnEnrollments(),
    getMyCertificates(),
  ]);

  const active = enrollments.filter((e) => e.status === "active" || e.status === "pending");
  const completed = enrollments.filter((e) => e.status === "completed");

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <header className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-mute">Lerner-Hub</span>
          <h1 className="text-3xl font-semibold tracking-tight mt-2">
            Hallo {me.first_name}.
          </h1>
          <p className="text-mute mt-1 text-sm">
            Status: <span className="font-medium text-ink">{me.status}</span>
            {me.last_login_at && (
              <> · letzter Login: <span className="font-mono">{new Date(me.last_login_at).toLocaleString("de-DE")}</span></>
            )}
          </p>
        </div>
        <form action="/api/auth/logout" method="post">
          <button className="text-sm px-3 py-2 rounded border border-line hover:bg-surface">
            Abmelden
          </button>
        </form>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Aktive Kurse</div>
          <div className="mt-3 text-3xl font-semibold">{active.length}</div>
          {active.length === 0 && (
            <p className="mt-2 text-sm text-mute">
              Sobald deine Anmeldung bestätigt ist, erscheint dein Kurs hier.
            </p>
          )}
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Abgeschlossen</div>
          <div className="mt-3 text-3xl font-semibold">{completed.length}</div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Zertifikate</div>
          <div className="mt-3 text-3xl font-semibold">{certificates.length}</div>
          <Link href="/zertifikate" className="mt-3 inline-block text-sm font-medium underline">
            Ansehen →
          </Link>
        </Card>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight mb-4">Deine Kurse</h2>
        {enrollments.length === 0 ? (
          <EmptyState
            title="Noch keine Einschreibung"
            body="Wähle ein Programm und melde dich für einen Termin an. Nach Bestätigung durch die Academy erscheint dein Kurs hier."
            cta={
              <Link
                href="/programme"
                className="px-5 py-2.5 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink"
              >
                Programme ansehen
              </Link>
            }
          />
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {enrollments.map((e) => (
              <li key={e.id} className="rounded-xl border border-line bg-bg p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{e.channel?.title ?? e.channel?.program_code ?? "Kurs"}</div>
                    <div className="text-xs text-mute mt-1 font-mono">
                      {e.channel?.starts_on ?? ""}
                      {e.channel?.location && ` · ${e.channel.location}`}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-surface2 text-mute">
                    {e.status}
                  </span>
                </div>
                <div className="mt-4">
                  <ProgressBar percent={e.completion_percent} label="Fortschritt" />
                </div>
                {e.channel?.slug && (
                  <div className="mt-3 text-right">
                    <Link
                      href={`/lernen/${e.channel.slug}/start` as never}
                      className="text-sm font-medium underline"
                    >
                      Kurs öffnen →
                    </Link>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
