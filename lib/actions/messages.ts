"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

interface ActionResult {
  success: boolean;
  error?: string;
}

export async function markMessageRead(
  id: string,
  isRead = true
): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("messages")
    .update({ is_read: isRead })
    .eq("id", id);

  if (error) {
    console.error("markMessageRead:", error.message);
    return { success: false, error: "Could not update this message." };
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("messages").delete().eq("id", id);

  if (error) {
    console.error("deleteMessage:", error.message);
    return { success: false, error: "Could not delete this message." };
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin");
  return { success: true };
}
