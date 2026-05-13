import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Anmeldung erhalten",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ msg?: string }>;
}

export default async function DankePage({ searchParams }: PageProps) {
  const { msg } = await searchParams;
  return (
    <section className="mx-auto max-w-2xl px-6 py-20 text-center">
      <span className="text-xs uppercase tracking-widest text-mute">Anmeldung erhalten</span>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Danke!</h1>
      <p className="mt-4 text-mute leading-relaxed">
        {msg ?? "Wir haben deine Anmeldung erhalten und melden uns mit den nächsten Schritten."}
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="px-5 py-2.5 rounded border border-line hover:bg-surface">Zur Startseite</Link>
        <Link href="/programme" className="px-5 py-2.5 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink">
          Weitere Programme
        </Link>
      </div>
    </section>
  );
}
