import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Anmelden",
  description: "Login zur GDDC Academy mit Magic-Link.",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ next?: string; sent?: string; error?: string; msg?: string }>;
}

export default async function LoginPage({ searchParams }: PageProps) {
  const sp = await searchParams;

  return (
    <section className="mx-auto max-w-md px-6 py-20">
      <h1 className="text-3xl font-semibold tracking-tight">Anmelden</h1>
      <p className="mt-3 text-mute text-sm">
        Geben Sie Ihre E-Mail-Adresse ein. Wir senden Ihnen einen Magic-Link, mit dem Sie Sie ohne Passwort
        einloggen kannst.
      </p>

      {sp.sent && (
        <div className="mt-6 rounded border border-success/40 bg-success/5 p-4 text-sm text-success">
          {sp.msg ?? "Magic-Link versendet. Bitte prüfe Ihr E-Mail-Postfach."}
        </div>
      )}
      {sp.error && (
        <div className="mt-6 rounded border border-danger/40 bg-danger/5 p-4 text-sm text-danger">
          {sp.msg ?? "Versand fehlgeschlagen. Bitte versuche es später erneut."}
        </div>
      )}

      <form className="mt-8 space-y-4" action="/api/auth/magic" method="post">
        {sp.next && <input type="hidden" name="next" value={sp.next} />}
        <label className="block text-sm font-medium">
          E-Mail
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="name@beispiel.de"
            className="mt-2 block w-full rounded border border-line px-4 py-3 outline-none focus:border-accent"
          />
        </label>
        <button
          type="submit"
          className="w-full px-5 py-3 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink"
        >
          Magic-Link senden
        </button>
      </form>

      <p className="mt-6 text-xs text-mute">
        Mit dem Login akzeptierst Sie die{" "}
        <Link href="/help/agb" className="underline">AGB</Link> und unsere{" "}
        <Link href="/help/datenschutz" className="underline">Datenschutzhinweise</Link>.
      </p>
    </section>
  );
}
