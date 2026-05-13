import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { findProgramBySlug } from "@/lib/programs";
import { getServerSupabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Prüfungstrainer",
  description: "STS-Prüfungstrainer V2 — eingebettete Test-Engine.",
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ code: string }>;
}

export default async function PruefungstrainerPage({ params }: PageProps) {
  const { code } = await params;
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=/pruefungstrainer/${code}`);

  const program = findProgramBySlug(code);

  return (
    <section className="mx-auto max-w-7xl px-6 py-8">
      <div className="flex items-center gap-3 text-xs">
        <Link href="/dashboard" className="text-mute hover:text-ink">Dashboard</Link>
        <span className="text-mute">/</span>
        <span className="font-mono">{code}</span>
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Prüfungstrainer {program?.code ?? code.toUpperCase()}
      </h1>
      <p className="mt-2 text-mute text-sm">
        Eingebettete Version unseres STS-Prüfungstrainer V2 — sandboxed, deine Antworten
        werden lokal im Trainer geprüft.
      </p>

      <div className="mt-6 rounded-xl border border-line overflow-hidden bg-bg">
        <iframe
          title="STS-Prüfungstrainer V2"
          src="/trainer/sts-pruefungstrainer-v2.html"
          sandbox="allow-scripts allow-same-origin allow-forms"
          className="w-full"
          style={{ height: "78vh", border: 0 }}
        />
      </div>

      <p className="mt-4 text-xs text-mute">
        Der eingebettete Trainer wird statisch ausgeliefert. Für die produktive Anbindung an{" "}
        <code className="font-mono">academy_test_attempt</code> ist die Edge-Function{" "}
        <code className="font-mono">academy_public_test_submit</code> (LINK) zuständig.
      </p>
    </section>
  );
}
