import { createClient } from "@/lib/supabase/server";
import type { Testimonial } from "@/types/index";

/** Testimonials, newest first. */
export async function getTestimonials(limit?: number): Promise<Testimonial[]> {
  const supabase = await createClient();
  let query = supabase
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });

  if (limit) query = query.limit(limit);

  const { data, error } = await query;

  if (error) {
    console.error("getTestimonials:", error.message);
    return [];
  }
  return data ?? [];
}
