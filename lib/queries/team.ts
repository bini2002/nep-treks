import { createClient } from "@/lib/supabase/server";
import type { TeamMember } from "@/types/index";

/** Team members for the About page, in the order they were added. */
export async function getTeamMembers(): Promise<TeamMember[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("team_members").select("*");

  if (error) {
    console.error("getTeamMembers:", error.message);
    return [];
  }
  return data ?? [];
}
