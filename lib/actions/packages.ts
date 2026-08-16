"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { packageSchema, type PackageFormValues } from "@/lib/validations/package";

interface ActionResult {
  success: boolean;
  error?: string;
}

function revalidatePackagePaths() {
  revalidatePath("/");
  revalidatePath("/packages");
  revalidatePath("/destinations");
  revalidatePath("/admin/packages");
}

export async function createPackage(
  values: PackageFormValues
): Promise<ActionResult> {
  const parsed = packageSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("packages").insert(parsed.data);

  if (error) {
    console.error("createPackage:", error.message);
    return {
      success: false,
      error: error.code === "23505"
        ? "That slug is already in use — choose another."
        : "Could not create the package.",
    };
  }

  revalidatePackagePaths();
  return { success: true };
}

export async function updatePackage(
  id: string,
  values: PackageFormValues
): Promise<ActionResult> {
  const parsed = packageSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("packages")
    .update(parsed.data)
    .eq("id", id);

  if (error) {
    console.error("updatePackage:", error.message);
    return {
      success: false,
      error: error.code === "23505"
        ? "That slug is already in use — choose another."
        : "Could not update the package.",
    };
  }

  revalidatePackagePaths();
  return { success: true };
}

export async function deletePackage(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("packages").delete().eq("id", id);

  if (error) {
    console.error("deletePackage:", error.message);
    return { success: false, error: "Could not delete this package." };
  }

  revalidatePackagePaths();
  return { success: true };
}
