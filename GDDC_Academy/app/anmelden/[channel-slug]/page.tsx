import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getChannelBySlug } from "@/lib/data";
import { findProgramBySlug, PROGRAMS } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Anmeldung",
  description: "Anmeldung für einen Schulungs-Durchlauf der GDDC Academy.",
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ "channel-slug": string }>;
}

export default async function AnmeldenPage({ params }: PageProps) {
  const { "channel-slug": slug } = await params;
  const channel = await getChannelBySlug(slug);

  // If the channel isn't in the DB yet (LINK migration 0120 outstanding), we
  // still allow generic enrollment by parsing the slug as a program code.
  const programCode =
    channel?.program_code ??
    PROGRAMS.find((p) => slug.toLowerCase().startsWith(p.slug))?.code;
  const program = programCode
    ? findProgramBySlug(programCode.toLowerCase().replace(/_/g, "-")) ?? PROGRAMS.find((p) => p.code === programCode)
    : undefined;

  if (!program) notFound();

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <div className="flex items-center gap-3 text-xs">
        <Link href="/programme" className="text-mute hover:text-ink">Programme</Link>
        <span className="text-mute">/</span>
        <Link href={`/programme/${program.slug}` as never} className="text-mute hover:text-ink">
          {program.code}
        </Link>
        <span className="text-mute">/</span>
        <span className="text-mute">Anmeldung</span>
      </div>

      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Anmeldung — {program.name}</h1>
      <p className="mt-3 text-mute">
        {channel
          ? `Durchlauf ${channel.slug} · Beginn ${channel.starts_on} · ${channel.location}`
          : "Wir nehmen deine Anmeldung auf und melden uns mit Termin-Optionen zurück."}
      </p>

      <form action="/api/anmelden" method="post" className="mt-10 space-y-5">
        <input type="hidden" name="channel_slug" value={slug} />
        <input type="hidden" name="program_code" value={program.code} />

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block text-sm font-medium">
            Vorname
            <input
              type="text"
              name="first_name"
              required
              autoComplete="given-name"
              className="mt-2 block w-full rounded border border-line px-4 py-3 outline-none focus:border-accent"
            />
          </label>
          <label className="block text-sm font-medium">
            Nachname
            <input
              type="text"
              name="last_name"
              required
              autoComplete="family-name"
              className="mt-2 block w-full rounded border border-line px-4 py-3 outline-none focus:border-accent"
            />
          </label>
        </div>

        <label className="block text-sm font-medium">
          E-Mail
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="mt-2 block w-full rounded border border-line px-4 py-3 outline-none focus:border-accent"
          />
        </label>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block text-sm font-medium">
            Geburtsdatum
            <input
              type="date"
              name="date_of_birth"
              className="mt-2 block w-full rounded border border-line px-4 py-3 outline-none focus:border-accent"
            />
          </label>
          <label className="block text-sm font-medium">
            Telefon (optional)
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              className="mt-2 block w-full rounded border border-line px-4 py-3 outline-none focus:border-accent"
            />
          </label>
        </div>

        <fieldset className="rounded border border-line p-4">
          <legend className="px-2 text-xs uppercase tracking-widest text-mute">Vorhandene Lizenzen</legend>
          <div className="grid gap-2 md:grid-cols-3 text-sm">
            {[
              { v: "a1a3", l: "A1/A3 Online" },
              { v: "a2_lba", l: "A2 (LBA)" },
              { v: "sts01", l: "STS-01" },
              { v: "sts02", l: "STS-02" },
              { v: "luc", l: "LUC" },
            ].map((o) => (
              <label key={o.v} className="flex items-center gap-2">
                <input type="checkbox" name="known_licenses" value={o.v} />
                {o.l}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" name="gdpr_consent" required className="mt-1" />
          <span>
            Ich willige in die Verarbeitung meiner Daten gemäß{" "}
            <Link href="/help/datenschutz" className="underline">Datenschutzerklärung</Link>{" "}
            ein und akzeptiere die <Link href="/help/agb" className="underline">AGB</Link>.
          </span>
        </label>

        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" name="marketing_consent" className="mt-1" />
          <span className="text-mute">
            Ich möchte Newsletter-Hinweise zu neuen Kursen und Terminen (jederzeit widerrufbar).
          </span>
        </label>

        {program.showLbaNotice && (
          <div className="rounded border-l-4 border-accent bg-accentSoft p-4 text-xs leading-relaxed">
            Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die behördliche A2-Prüfung
            erfolgt ausschließlich beim Luftfahrt-Bundesamt (LBA). Diese Plattform ersetzt
            die LBA-Prüfung nicht.
          </div>
        )}

        <button
          type="submit"
          className="w-full px-5 py-3 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink"
        >
          Anmeldung absenden
        </button>
      </form>
    </section>
  );
}
