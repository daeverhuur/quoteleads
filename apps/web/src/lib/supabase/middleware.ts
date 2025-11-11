import { type NextRequest, NextResponse } from "next/server";
import { createServerClient, serializeCookieHeader, parseCookieHeader } from "@supabase/ssr";
import { env } from "../env";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return parseCookieHeader(request.headers.get("cookie") ?? "");
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Check for session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect unauthenticated users to signin when trying to access protected routes
  if (!user) {
    const path = request.nextUrl.pathname;
    if (
      path.startsWith("/app") ||
      path === "/onboarding" ||
      path === "/checkout" ||
      path === "/settings"
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/signin";
      url.searchParams.set("redirectTo", path);
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

