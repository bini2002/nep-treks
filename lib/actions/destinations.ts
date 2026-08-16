"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  destinationSchema,
  type DestinationFormValues,
} from "@/lib/validations/destination";

interface ActionResult {
  success: boolean;
  error?: string;
}

function revalidateDestinationPaths() {
  revalidatePath("/");
  revalidatePath("/destinations");
  revalidatePath("/admin/destinations");
}

export async function createDestination(
  values: DestinationFormValues
): Promise<ActionResult> {
  const parsed = destinationSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("destinations").insert(parsed.data);

  if (error) {
    console.error("createDestination:", error.message);
    return {
      success: false,
      error: error.code === "23505"
        ? "That slug is already in use — choose another."
        : "Could not create the destination.",
    };
  }

  revalidateDestinationPaths();
  return { success: true };
}

export async function updateDestination(
  id: string,
  values: DestinationFormValues
): Promise<ActionResult> {
  const parsed = destinationSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("destinations")
    .update(parsed.data)
    .eq("id", id);

  if (error) {
    console.error("updateDestination:", error.message);
    return {
      success: false,
      error: error.code === "23505"
        ? "That slug is already in use — choose another."
        : "Could not update the destination.",
    };
  }

  revalidateDestinationPaths();
  return { success: true };
}

export async function deleteDestination(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("destinations").delete().eq("id", id);

  if (error) {
    console.error("deleteDestination:", error.message);
    return {
      success: false,
      error:
        "Could not delete this destination — remove its packages first.",
    };
  }

  revalidateDestinationPaths();
  return { success: true };
}
