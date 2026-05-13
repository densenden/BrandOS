import { getServerSupabase } from "./supabase";
import { PROGRAMS, type Program } from "./programs";

/**
 * Read-side helpers. Each helper attempts a Supabase read against the LINK
 * tables; if the table is not yet deployed (PRD 80 migration 0120) we fall
 * back to seeded mock data so the public site keeps rendering in dev.
 *
 * Once 0120 lands these fallbacks can be deleted.
 */

export interface AcademyChannel {
  id: string;
  slug: string;
  program_code: string;
  starts_on: string;
  ends_on: string | null;
  location: string;
  seats_total: number;
  seats_taken: number;
  status: "draft" | "enrolling" | "scheduled" | "running" | "exam_phase" | "archived";
  gddc_segment?: "civilian" | "bw" | "both";
}

const TABLE_MISSING_CODES = new Set(["42P01", "PGRST205", "PGRST200"]);

function isMissingTable(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  if (error.code && TABLE_MISSING_CODES.has(error.code)) return true;
  return Boolean(error.message?.toLowerCase().includes("does not exist"));
}

export async function listPrograms(): Promise<Program[]> {
  const supabase = await getServerSupabase();
  const { data, error } = await supabase
    .from("academy_program")
    .select("code, slug, name, title, category, ue, segment")
    .eq("active", true)
    .neq("visibility", "invite")
    .neq("segment", "bw");

  if (error || !data) {
    if (!isMissingTable(error)) {
      console.warn("[academy] listPrograms failed", error?.message);
    }
    return PROGRAMS;
  }

  // Merge live rows with local descriptive data (curriculum, copy) until LINK
  // provides those fields itself.
  return PROGRAMS.map((seed) => {
    const live = data.find((r) => r.code === seed.code);
    if (!live) return seed;
    return {
      ...seed,
      name: (live.name as string | null) ?? (live.title as string | null) ?? seed.name,
    };
  });
}

export async function listUpcomingChannels(limit = 12): Promise<AcademyChannel[]> {
  const supabase = await getServerSupabase();
  const { data, error } = await supabase
    .from("academy_channel")
    .select("id, slug, program_code, starts_on, ends_on, location, seats_total, seats_taken, status, gddc_segment")
    .in("status", ["enrolling", "scheduled", "running", "exam_phase"])
    .neq("gddc_segment", "bw")
    .order("starts_on", { ascending: true })
    .limit(limit);

  if (error || !data) {
    if (!isMissingTable(error)) {
      console.warn("[academy] listUpcomingChannels failed", error?.message);
    }
    return [];
  }
  return data as AcademyChannel[];
}

export async function getChannelBySlug(slug: string): Promise<AcademyChannel | null> {
  const supabase = await getServerSupabase();
  const { data, error } = await supabase
    .from("academy_channel")
    .select("id, slug, program_code, starts_on, ends_on, location, seats_total, seats_taken, status, gddc_segment")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    if (!isMissingTable(error)) {
      console.warn("[academy] getChannelBySlug failed", error?.message);
    }
    return null;
  }
  return data as AcademyChannel;
}

export interface ParticipantSelf {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  status: string;
  locale: string;
  last_login_at: string | null;
  known_licenses: Record<string, unknown>;
}

export interface OwnEnrollmentWithChannel {
  id: string;
  status: string;
  completion_percent: number;
  channel: {
    id: string;
    slug: string;
    title: string;
    program_code: string;
    starts_on: string | null;
    location: string | null;
  } | null;
}

export async function listOwnEnrollments(): Promise<OwnEnrollmentWithChannel[]> {
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data: me } = await supabase
    .from("academy_participant")
    .select("id")
    .eq("auth_user_id", user.id)
    .maybeSingle();
  if (!me) return [];

  const { data, error } = await supabase
    .from("academy_enrollment")
    .select(
      `id, status, completion_percent,
       channel:academy_channel(id, slug, title, program_code, starts_on, location)`,
    )
    .eq("participant_id", (me as { id: string }).id);

  if (error || !data) return [];
  return data as unknown as OwnEnrollmentWithChannel[];
}

export async function getOwnParticipant(): Promise<ParticipantSelf | null> {
  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("academy_participant")
    .select("id, email, first_name, last_name, status, locale, last_login_at, known_licenses")
    .eq("auth_user_id", user.id)
    .maybeSingle();

  if (error || !data) return null;
  return data as ParticipantSelf;
}
