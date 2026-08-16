import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";

/**
 * Supabase client for use inside Server Components, Server Actions, and
 * Route Handlers. Reads/writes the auth cookie via `next/headers`.
 *
 * Must be created fresh per request (cookies() is request-scoped) —
 * never hoist a single instance into a module-level singleton.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component render — safe to ignore because
            // middleware handles session refresh on every request.
          }
        },
      },
    }
  );
}

/**
 * Admin-privileged client using the service role key. Bypasses RLS —
 * only ever import this inside Server Actions / Route Handlers that have
 * already verified the caller is an authenticated admin. Never import
 * this into a Client Component or send the key to the browser.
 */
export async function createServiceRoleClient() {
  const { createClient: createRawClient } = await import("@supabase/supabase-js");
  return createRawClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}
