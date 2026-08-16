import { createClient } from "@/lib/supabase/server";
import type { ContactMessage } from "@/types/index";

/** All contact form submissions for the admin dashboard, newest first. */
export async function getMessages(): Promise<ContactMessage[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getMessages:", error.message);
    return [];
  }
  return data ?? [];
}
