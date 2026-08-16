"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { BookingStatus } from "@/types/index";

interface ActionResult {
  success: boolean;
  error?: string;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus
): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("updateBookingStatus:", error.message);
    return { success: false, error: "Could not update the booking status." };
  }

  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteBooking(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("bookings").delete().eq("id", id);

  if (error) {
    console.error("deleteBooking:", error.message);
    return { success: false, error: "Could not delete this booking." };
  }

  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
  return { success: true };
}
