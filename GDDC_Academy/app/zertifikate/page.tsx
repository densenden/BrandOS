import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSupabase } from "@/lib/supabase";
import { EmptyState } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Zertifikate",
  description: "Deine ausgestellten Zertifikate der GDDC Academy.",
  robots: { index: false, follow: false },
};

interface Certificate {
  id: string;
  code: string;
  issued_at: string;
  valid_until: string | null;
  revoked_at: string | null;
  watermark_kind: "none" | "bw" | "kritis";
  enrollment: {
    channel: {
      title: string;
      program: { code: string; name: string | null; title: string } | null;
    } | null;
  } | null;
}

function certStatus(c: Certificate): "valid" | "expired" | "revoked" {
  if (c.revoked_at) return "revoked";
  if (c.valid_until && new Date(c.valid_until) < new Date()) return "expired";
  return "valid";
}

export default async function ZertifikatePage() {
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/zertifikate");

  const { data } = await supabase
    .from("academy_certificate")
    .select(`
      id, code, issued_at, valid_until, revoked_at, watermark_kind,
      enrollment:academy_enrollment(
        channel:academy_channel(
          title,
          program:academy_program(code, name, title)
        )
      )
    `)
    .order("issued_at", { ascending: false });
  // Cast via `unknown`: PostgREST always returns joined relations as arrays in
  // the generated TS types, but for a many-to-one FK like cert → enrollment →
  // channel → program the runtime shape is a single object (or null).
  const certificates = (data ?? []) as unknown as Certificate[];

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <span className="text-xs uppercase tracking-widest text-mute">Lerner-Hub</span>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Zertifikate</h1>

      {certificates.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Noch keine Zertifikate ausgestellt"
            body="Nach erfolgreichem Abschluss eines Kurses erscheint dein PDF-Zertifikat hier. Es trägt einen Verify-Code, mit dem Dritte die Echtheit bestätigen können."
            cta={
              <Link href="/programme" className="px-5 py-2.5 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink">
                Programme ansehen
              </Link>
            }
          />
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-line rounded-xl border border-line bg-bg">
          {certificates.map((c) => {
            const status = certStatus(c);
            const programName =
              c.enrollment?.channel?.program?.name ??
              c.enrollment?.channel?.program?.title ??
              c.enrollment?.channel?.program?.code ??
              "Kurs";
            return (
              <li key={c.id} className="p-5 flex items-center justify-between">
                <div>
                  <div className="font-semibold">{programName}</div>
                  <div className="text-xs text-mute font-mono mt-1">
                    Code {c.code} · ausgestellt {new Date(c.issued_at).toLocaleDateString("de-DE")}
                    {c.valid_until && ` · gültig bis ${new Date(c.valid_until).toLocaleDateString("de-DE")}`}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {c.watermark_kind !== "none" && (
                    <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-accentSoft text-ink">
                      {c.watermark_kind}
                    </span>
                  )}
                  <span
                    className={`text-xs uppercase px-2 py-1 rounded ${
                      status === "valid"
                        ? "bg-success/10 text-success"
                        : status === "revoked"
                          ? "bg-danger/10 text-danger"
                          : "bg-surface2 text-mute"
                    }`}
                  >
                    {status}
                  </span>
                  <Link
                    href={`/verify/${c.code}` as never}
                    className="text-sm font-medium underline"
                  >
                    Verify-Seite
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
