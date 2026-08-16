"use server";

import { newsletterSchema } from "@/lib/validations/newsletter";

interface ActionResult {
  success: boolean;
  error?: string;
}

/**
 * Validates a newsletter signup email. This intentionally does not persist
 * anywhere yet — there's no `subscribers` table in the schema, since most
 * teams pipe this straight into an ESP (Mailchimp, Klaviyo, etc.) instead of
 * their own database. Wire the TODO below up to your provider's API.
 */
export async function subscribeNewsletter(email: string): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse({ email });
  if (!parsed.success) {
    return { success: false, error: "Enter a valid email address." };
  }

  // TODO: call your email service provider's subscribe endpoint here, e.g.
  //   await fetch("https://api.yourprovider.com/lists/.../members", { ... })

  return { success: true };
}
