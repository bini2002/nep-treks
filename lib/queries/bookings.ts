import { createClient } from "@/lib/supabase/server";
import type { Booking } from "@/types/index";

/** All bookings for the admin dashboard, newest first, with package title attached. */
export async function getBookings(): Promise<Booking[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*, package:packages(id, slug, title, price)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getBookings:", error.message);
    return [];
  }
  return (data as unknown as Booking[]) ?? [];
}
