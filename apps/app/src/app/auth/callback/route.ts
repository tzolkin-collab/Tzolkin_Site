import { NextResponse, type NextRequest } from "next/server";
import { authConfigured, landing } from "@/lib/supabase/env";
import { createClient, roleOf } from "@/lib/supabase/server";

/** Google sends the person back here. Trade the code for a session, then land them by role. */
export async function GET(request: NextRequest) {
  const to = (path: string) => NextResponse.redirect(new URL(path, request.url));
  const code = request.nextUrl.searchParams.get("code");
  if (!authConfigured || !code) return to("/login?error=sign_in_failed");

  const db = await createClient();
  const { data, error } = await db.auth.exchangeCodeForSession(code);
  if (error || !data.user) return to("/login?error=sign_in_failed");

  let role = await roleOf(db, data.user.id);
  if (!role) {
    // Invited after a first sign-in attempt: turn the invitation into a profile now.
    await db.rpc("claim_invite");
    role = await roleOf(db, data.user.id);
  }
  if (!role) {
    await db.auth.signOut();
    return to("/login?error=not_invited");
  }
  return to(landing[role]);
}
