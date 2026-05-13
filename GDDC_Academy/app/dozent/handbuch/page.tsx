import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSupabase } from "@/lib/supabase";
import { ackHandbook } from "@/lib/academy";
import { HandbookAckList, type HandbookItem } from "@/components/dozent/HandbookAckList";

export const metadata: Metadata = {
  title: "Dozentenhandbuch",
  description: "Aktuelle Versionen des Dozentenhandbuchs zum Lesen und Bestätigen.",
  robots: { index: false, follow: false },
};

export default async function HandbuchPage() {
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dozent/handbuch");

  // Find this user's instructor record (used to read existing acknowledgements).
  const { data: instructor } = await supabase
    .from("academy_instructor")
    .select(`id, employee:employees!inner(auth_user_id)`)
    .eq("employee.auth_user_id", user.id)
    .maybeSingle<{ id: string }>();

  const { data: versions } = await supabase
    .from("academy_handbook_version")
    .select("id, semver, segment, effective_at")
    .order("effective_at", { ascending: false });

  let items: HandbookItem[] = [];
  if (versions) {
    const versionList = versions as Array<{
      id: string;
      semver: string;
      segment: "civilian" | "bw" | "both";
      effective_at: string;
    }>;
    let ackMap = new Map<string, string | null>();
    if (instructor) {
      const { data: acks } = await supabase
        .from("academy_handbook_acknowledgement")
        .select("handbook_version_id, ack_at")
        .eq("instructor_id", instructor.id)
        .in("handbook_version_id", versionList.map((v) => v.id));
      ackMap = new Map(
        ((acks ?? []) as Array<{ handbook_version_id: string; ack_at: string | null }>).map(
          (a) => [a.handbook_version_id, a.ack_at],
        ),
      );
    }
    items = versionList.map((v) => ({
      version_id: v.id,
      semver: v.semver,
      effective_at: v.effective_at,
      segment: v.segment,
      ack_at: ackMap.get(v.id) ?? null,
    }));
  }

  async function ackAction(versionId: string) {
    "use server";
    try {
      const result = await ackHandbook({ handbook_version_id: versionId });
      return { ok: Boolean(result.ok), error: result.error };
    } catch (e) {
      return { ok: false, error: (e as Error).message };
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <span className="text-xs uppercase tracking-widest text-mute">Dozenten-Self-Service</span>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Dozentenhandbuch</h1>
      <p className="mt-2 text-mute text-sm">
        Bestätige jede neue Handbuch-Version. Der Klick wird über die Edge-Function{" "}
        <code className="font-mono">academy_public_handbook_ack</code> als{" "}
        <code className="font-mono">academy_handbook_acknowledgement</code> protokolliert.
      </p>

      <div className="mt-8">
        <HandbookAckList items={items} onAck={ackAction} />
      </div>
    </section>
  );
}
