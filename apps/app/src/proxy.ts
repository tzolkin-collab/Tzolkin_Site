import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { authConfigured, landing, supabaseKey, supabaseUrl, type Role } from "@/lib/supabase/env";

const teamOnly = /^\/team(\/|$)/;
const clientOnly = /^\/(home|library|orders|chat|account)(\/|$)/;

/**
 * Keeps the session fresh and guards the two areas:
 * /team/* is for the Tzolkin team, the client area is for clients. Everyone else goes to /login.
 * Without Supabase configured (preview mode) every route stays open with example data.
 */
export async function proxy(request: NextRequest) {
  if (!authConfigured) return NextResponse.next();

  let response = NextResponse.next({ request });
  const db = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list) response.cookies.set(name, value, options);
      },
    },
  });

  const path = request.nextUrl.pathname;
  const { data } = await db.auth.getUser();
  const user = data.user;
  const guarded = teamOnly.test(path) || clientOnly.test(path);

  const go = (to: string) => {
    const redirect = NextResponse.redirect(new URL(to, request.url));
    for (const c of response.cookies.getAll()) redirect.cookies.set(c);
    return redirect;
  };

  if (!user) return guarded ? go("/login") : response;
  if (!guarded && path !== "/login") return response;

  const { data: profile } = await db.from("profiles").select("role").eq("user_id", user.id).maybeSingle();
  const role: Role | null = profile?.role === "team" || profile?.role === "client" ? profile.role : null;

  if (!role) return path === "/login" ? response : go("/login?error=not_invited");
  if (path === "/login") return go(landing[role]);
  if (teamOnly.test(path) && role !== "team") return go(landing.client);
  if (clientOnly.test(path) && role !== "client") return go(landing.team);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|pwa-icon|brands|samples|auth).*)"],
};
