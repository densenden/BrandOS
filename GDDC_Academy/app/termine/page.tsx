import type { Metadata } from "next";
import Link from "next/link";
import { listUpcomingChannels } from "@/lib/data";
import { PROGRAMS } from "@/lib/programs";
import { EmptyState } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Termine",
  description: "Alle aktuellen Schulungstermine der GDDC Academy.",
};

const programByCode = new Map(PROGRAMS.map((p) => [p.code, p]));

export default async function TerminePage() {
  const channels = await listUpcomingChannels(40);

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <span className="text-xs uppercase tracking-widest text-mute">Termine</span>
      <h1 className="text-4xl font-semibold tracking-tight mt-2">Anstehende Durchläufe</h1>
      <p className="mt-3 text-mute">
        Live aus dem Academy-Backend (LINK). Bei Bedarf melden wir uns mit alternativen Terminen.
      </p>

      {channels.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Aktuell keine offenen Durchläufe gelistet"
            body="Die Termin-Pipeline wird vom Academy-Backend (LINK) live geliefert. Sobald die academy_channel-Tabelle Einträge enthält, erscheinen hier die nächsten Durchläufe."
            cta={
              <Link href="/programme" className="px-5 py-2.5 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink">
                Programme ansehen
              </Link>
            }
          />
        </div>
      ) : (
        <ul className="mt-10 divide-y divide-line rounded-xl border border-line bg-bg">
          {channels.map((c) => {
            const p = programByCode.get(c.program_code);
            const seatsLeft = Math.max(0, c.seats_total - c.seats_taken);
            return (
              <li key={c.id} className="p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-semibold truncate">{p?.name ?? c.program_code}</div>
                  <div className="text-xs text-mute mt-1 font-mono">
                    {c.starts_on}
                    {c.ends_on && ` – ${c.ends_on}`}
                    {" · "}{c.location}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-mute">{seatsLeft} Plätze frei</span>
                  <Link
                    href={`/anmelden/${c.slug}` as never}
                    className="text-sm font-semibold px-4 py-2 rounded bg-ink text-bg hover:bg-accent hover:text-ink"
                  >
                    Anmelden
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
