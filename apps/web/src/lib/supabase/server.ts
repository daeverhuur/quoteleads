import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { env } from "../env";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(
          name: string,
          value: string,
          options?: Parameters<typeof cookieStore.set>[2]
        ) {
          try {
            cookieStore.set(name, value, options);
          } catch {
            // Ignore in Server Components where setting cookies isn't allowed.
          }
        },
        remove(name: string) {
          try {
            cookieStore.delete(name);
          } catch {
            // Ignore in Server Components.
          }
        },
      },
    }
  );
}

