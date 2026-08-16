"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { bookingSchema, type BookingFormValues } from "@/lib/validations/booking";

interface ActionResult {
  success: boolean;
  error?: string;
}

/** Validates and inserts a trek booking request into `bookings` as "pending". */
export async function submitBooking(
  values: BookingFormValues
): Promise<ActionResult> {
  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("bookings").insert({
    package_id: parsed.data.package_id,
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    travelers_count: parsed.data.travelers_count,
    trek_date: parsed.data.trek_date,
    message: parsed.data.message || null,
    status: "pending",
  });

  if (error) {
    console.error("submitBooking:", error.message);
    return {
      success: false,
      error: "Something went wrong submitting your booking. Please try again.",
    };
  }

  revalidatePath("/admin/bookings");
  return { success: true };
}
