import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Zertifikat prüfen",
  description: "Verifikation eines GDDC-Academy-Zertifikats.",
  robots: { index: false, follow: false },
};

interface VerifyResult {
  valid: boolean;
  participant_initials?: string;
  program?: string;
  issued_at?: string;
  expires_at?: string | null;
  watermark_kind?: "none" | "bw" | "kritis";
  revoked?: boolean;
}

async function verify(code: string): Promise<VerifyResult | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/academy_certificate_verify?code=${encodeURIComponent(code)}`, {
      next: { revalidate: 60 },
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as VerifyResult;
  } catch {
    return null;
  }
}

export default async function VerifyPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const result = await verify(code);
  if (!result) notFound();

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <span className="text-xs uppercase tracking-widest text-mute">Zertifikats-Prüfung</span>
      <h1 className="text-3xl font-semibold tracking-tight mt-2">
        Code <span className="font-mono">{code.slice(0, 8)}…</span>
      </h1>

      {result.valid ? (
        <div className="mt-8 rounded-xl border border-success/40 bg-success/5 p-8">
          <div className="text-success font-semibold text-lg">Gültiges Zertifikat</div>
          <dl className="mt-4 grid gap-3 text-sm">
            <div className="flex justify-between border-b border-line pb-2">
              <dt className="text-mute">Teilnehmer</dt>
              <dd className="font-medium">{result.participant_initials ?? "—"}</dd>
            </div>
            <div className="flex justify-between border-b border-line pb-2">
              <dt className="text-mute">Programm</dt>
              <dd className="font-medium">{result.program ?? "—"}</dd>
            </div>
            <div className="flex justify-between border-b border-line pb-2">
              <dt className="text-mute">Ausgestellt am</dt>
              <dd className="font-mono">{result.issued_at ?? "—"}</dd>
            </div>
            <div className="flex justify-between border-b border-line pb-2">
              <dt className="text-mute">Gültig bis</dt>
              <dd className="font-mono">{result.expires_at ?? "unbegrenzt"}</dd>
            </div>
            {result.watermark_kind && result.watermark_kind !== "none" && (
              <div className="flex justify-between">
                <dt className="text-mute">Klassifikation</dt>
                <dd className="font-medium uppercase">{result.watermark_kind}</dd>
              </div>
            )}
          </dl>
        </div>
      ) : result.revoked ? (
        <div className="mt-8 rounded-xl border border-danger/40 bg-danger/5 p-8">
          <div className="text-danger font-semibold text-lg">Zertifikat widerrufen</div>
          <p className="mt-3 text-mute">Dieses Zertifikat wurde durch die GDDC zurückgezogen und ist nicht mehr gültig.</p>
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-warning/40 bg-warning/5 p-8">
          <div className="text-warning font-semibold text-lg">Kein gültiges Zertifikat gefunden</div>
          <p className="mt-3 text-mute">Bitte prüfe den Code. Bei Rückfragen wende dich an academy-support@gddc-sh.de.</p>
        </div>
      )}

      <p className="mt-10 text-xs text-mute">
        Aus Datenschutzgründen zeigen wir nur die für die Verifikation nötigen Felder. Vollständige
        Zertifikats-Inhalte sind nur den jeweiligen Teilnehmern und Auftraggebern zugänglich.
      </p>
    </section>
  );
}
