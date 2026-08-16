"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact";

interface ActionResult {
  success: boolean;
  error?: string;
}

/** Validates and inserts a contact form submission into `messages`. */
export async function submitContactMessage(
  values: ContactFormValues
): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    message: parsed.data.message,
  });

  if (error) {
    console.error("submitContactMessage:", error.message);
    return {
      success: false,
      error: "Something went wrong sending your message. Please try again.",
    };
  }

  revalidatePath("/admin/messages");
  return { success: true };
}
