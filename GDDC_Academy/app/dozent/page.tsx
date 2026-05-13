import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSupabase } from "@/lib/supabase";
import { Card, EmptyState } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Dozenten-Hub",
  description: "Self-Service für Academy-Dozenten.",
  robots: { index: false, follow: false },
};

interface InstructorRow {
  id: string;
  status: string;
  security_clearance: string;
  employee: {
    first_name: string | null;
    last_name: string | null;
    name?: string | null;
    email: string | null;
  } | null;
}

interface AssignmentRow {
  id: string;
  role: string;
  channel: {
    id: string;
    slug: string;
    title: string;
    program_code: string | null;
    starts_on: string | null;
    status: string;
    gddc_segment: string;
  } | null;
}

export default async function DozentPage() {
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dozent");

  // Resolve instructor row through employees.auth_user_id link.
  const { data: instructor } = await supabase
    .from("academy_instructor")
    .select(
      `id, status, security_clearance,
       employee:employees(first_name, last_name, email)`,
    )
    .eq("employee.auth_user_id", user.id)
    .maybeSingle<InstructorRow>();

  const displayName =
    [instructor?.employee?.first_name, instructor?.employee?.last_name]
      .filter(Boolean)
      .join(" ") ||
    instructor?.employee?.name ||
    instructor?.employee?.email ||
    user.email ||
    "Dozent:in";

  let assignments: AssignmentRow[] = [];
  if (instructor) {
    const { data } = await supabase
      .from("academy_instructor_assignment")
      .select(
        `id, role,
         channel:academy_channel(id, slug, title, program_code, starts_on, status, gddc_segment)`,
      )
      .eq("instructor_id", instructor.id);
    assignments = (data ?? []) as unknown as AssignmentRow[];
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <span className="text-xs uppercase tracking-widest text-mute">Dozenten-Self-Service</span>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{displayName}</h1>
      {instructor && (
        <p className="mt-1 text-mute text-sm">
          Status: <span className="font-medium text-ink">{instructor.status}</span>
          {instructor.security_clearance !== "none" && (
            <> · Clearance <span className="font-mono">{instructor.security_clearance.toUpperCase()}</span></>
          )}
        </p>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Zugewiesene Durchläufe</div>
          <div className="mt-3 text-3xl font-semibold">{assignments.length}</div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Status</div>
          <div className="mt-3 text-3xl font-semibold capitalize">
            {instructor?.status ?? "—"}
          </div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-widest text-mute">Handbuch</div>
          <Link href="/dozent/handbuch" className="mt-3 inline-block text-sm font-medium underline">
            Versionen ansehen →
          </Link>
        </Card>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight mb-4">Deine Kurse</h2>
        {assignments.length === 0 ? (
          <EmptyState
            title="Noch keine Zuweisungen sichtbar"
            body="Sobald die Academy-Leitung dich einem Durchlauf zugewiesen hat, erscheint er hier mit Teilnehmer-Tabelle, Material-Upload und Discuss-Tab."
          />
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {assignments.map((a) => (
              <li key={a.id} className="rounded-xl border border-line bg-bg p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{a.channel?.title}</div>
                    <div className="text-xs text-mute mt-1 font-mono">
                      {a.channel?.program_code} · {a.channel?.starts_on ?? ""}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-surface2 text-mute">
                    {a.role}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-accentSoft text-ink">
                    {a.channel?.status}
                  </span>
                  {a.channel?.slug && (
                    <Link
                      href={`/lernen/${a.channel.slug}/start` as never}
                      className="text-sm font-medium underline"
                    >
                      Detail →
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
