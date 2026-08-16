"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";

interface ActionResult {
  success: boolean;
  error?: string;
}

/**
 * Signs an admin in with Supabase Auth. There is no public sign-up flow —
 * admin users are created directly in the Supabase dashboard (see
 * SETUP_GUIDE.md), so any authenticated session is treated as an admin.
 */
export async function login(
  values: LoginFormValues,
  redirectTo?: string
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Enter a valid email and password." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return { success: false, error: "Incorrect email or password." };
  }

  // redirect() must be called outside try/catch — it throws internally.
  redirect(redirectTo && redirectTo.startsWith("/admin") ? redirectTo : "/admin");
}

export async function logout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
