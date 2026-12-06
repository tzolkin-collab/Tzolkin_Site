import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseKey, supabaseUrl, type Role } from "./env";

export async function createClient() {
  const store = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) store.set(name, value, options);
        } catch {
          // Called from a Server Component: cookies are read-only there; proxy.ts refreshes the session.
        }
      },
    },
  });
}

type Db = Awaited<ReturnType<typeof createClient>>;

/** The signed-in person's role, or null when they have no invitation. RLS only lets them read their own row. */
export async function roleOf(db: Db, userId: string): Promise<Role | null> {
  const { data } = await db.from("profiles").select("role").eq("user_id", userId).maybeSingle();
  return data?.role === "team" || data?.role === "client" ? data.role : null;
}
