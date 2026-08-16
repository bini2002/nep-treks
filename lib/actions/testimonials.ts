"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  testimonialSchema,
  type TestimonialFormValues,
} from "@/lib/validations/testimonial";

interface ActionResult {
  success: boolean;
  error?: string;
}

function revalidateTestimonialPaths() {
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}

export async function createTestimonial(
  values: TestimonialFormValues
): Promise<ActionResult> {
  const parsed = testimonialSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").insert({
    ...parsed.data,
    photo_url: parsed.data.photo_url || null,
  });

  if (error) {
    console.error("createTestimonial:", error.message);
    return { success: false, error: "Could not create the testimonial." };
  }

  revalidateTestimonialPaths();
  return { success: true };
}

export async function updateTestimonial(
  id: string,
  values: TestimonialFormValues
): Promise<ActionResult> {
  const parsed = testimonialSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("testimonials")
    .update({ ...parsed.data, photo_url: parsed.data.photo_url || null })
    .eq("id", id);

  if (error) {
    console.error("updateTestimonial:", error.message);
    return { success: false, error: "Could not update the testimonial." };
  }

  revalidateTestimonialPaths();
  return { success: true };
}

export async function deleteTestimonial(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").delete().eq("id", id);

  if (error) {
    console.error("deleteTestimonial:", error.message);
    return { success: false, error: "Could not delete this testimonial." };
  }

  revalidateTestimonialPaths();
  return { success: true };
}
