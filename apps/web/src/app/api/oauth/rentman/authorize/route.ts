import { NextRequest, NextResponse } from "next/server";
import { getRentmanAuthorizationUrl } from "@/lib/oauth/rentman";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const state = url.searchParams.get("state");

  if (!state) {
    return NextResponse.json(
      { error: "Missing required state parameter" },
      { status: 400 }
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    const signinUrl = request.nextUrl.clone();
    signinUrl.pathname = "/signin";
    const referer = request.headers.get("referer");
    let redirectTarget = "/app";
    if (referer) {
      try {
        redirectTarget = new URL(referer).pathname || redirectTarget;
      } catch {
        // ignore invalid referer
      }
    }
    signinUrl.searchParams.set("redirectTo", redirectTarget);
    return NextResponse.redirect(signinUrl);
  }

  const callbackUrl = `${url.origin}/api/auth/callback/rentman`;
  const authUrl = getRentmanAuthorizationUrl(callbackUrl, state);

  return NextResponse.redirect(authUrl);
}


