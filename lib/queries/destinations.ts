import { createClient } from "@/lib/supabase/server";
import type { Destination } from "@/types/index";

/** All destinations, alphabetical by name. Used by the /destinations grid. */
export async function getDestinations(): Promise<Destination[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    console.error("getDestinations:", error.message);
    return [];
  }
  return data ?? [];
}

/** A single destination by its URL slug, or null if it doesn't exist. */
export async function getDestinationBySlug(
  slug: string
): Promise<Destination | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("getDestinationBySlug:", error.message);
    return null;
  }
  return data;
}

/** A handful of destinations for the landing page carousel/grid. */
export async function getFeaturedDestinations(
  limit = 6
): Promise<Destination[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("getFeaturedDestinations:", error.message);
    return [];
  }
  return data ?? [];
}
