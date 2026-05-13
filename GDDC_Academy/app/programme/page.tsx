import type { Metadata } from "next";
import Link from "next/link";
import { listPrograms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Programme",
  description: "Alle Schulungsprogramme der GDDC Academy im Überblick.",
};

export default async function ProgrammePage() {
  const programs = await listPrograms();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <span className="text-xs uppercase tracking-widest text-mute">Katalog</span>
      <h1 className="text-4xl font-semibold tracking-tight mt-2">Alle Programme</h1>
      <p className="mt-3 text-mute max-w-2xl">
        Klicke auf ein Programm für Curriculum, Termine, Dozenten und Preis.
      </p>

      <div className="grid gap-5 mt-10 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((p) => (
          <Link
            key={p.code}
            href={`/programme/${p.slug}` as never}
            className="block rounded-xl border border-line p-6 hover:shadow-card transition bg-bg"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-mute">{p.code}</span>
              <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-accentSoft text-ink">
                {p.category}
              </span>
            </div>
            <h2 className="text-lg font-semibold mb-2">{p.name}</h2>
            <p className="text-sm text-mute leading-relaxed mb-4 line-clamp-3">{p.short}</p>
            <div className="text-xs text-mute font-mono">{p.ue} UE · {p.duration}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
