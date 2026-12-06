/**
 * Supabase connection, read from the environment (see apps/app/env.example).
 * While these are missing the app runs in preview mode: example data, no sign-in, no route guard.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
export const authConfigured = supabaseUrl !== "" && supabaseKey !== "";

export type Role = "team" | "client";

/** Where each role lands after signing in. */
export const landing: Record<Role, string> = { team: "/team/clients", client: "/home" };
