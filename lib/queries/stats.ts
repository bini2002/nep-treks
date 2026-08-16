import { createClient } from "@/lib/supabase/server";

export interface DashboardStats {
  destinations: number;
  packages: number;
  bookings: number;
  pendingBookings: number;
  messages: number;
  unreadMessages: number;
}

/** Row counts for the admin dashboard's stat cards, fetched in parallel. */
export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();

  const [
    destinations,
    packages,
    bookings,
    pendingBookings,
    messages,
    unreadMessages,
  ] = await Promise.all([
    supabase.from("destinations").select("id", { count: "exact", head: true }),
    supabase.from("packages").select("id", { count: "exact", head: true }),
    supabase.from("bookings").select("id", { count: "exact", head: true }),
    supabase
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase.from("messages").select("id", { count: "exact", head: true }),
    supabase
      .from("messages")
      .select("id", { count: "exact", head: true })
      .eq("is_read", false),
  ]);

  return {
    destinations: destinations.count ?? 0,
    packages: packages.count ?? 0,
    bookings: bookings.count ?? 0,
    pendingBookings: pendingBookings.count ?? 0,
    messages: messages.count ?? 0,
    unreadMessages: unreadMessages.count ?? 0,
  };
}
