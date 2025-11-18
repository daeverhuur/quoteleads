import { NextRequest, NextResponse } from "next/server";
import { getGmailAuthUrl } from "@/lib/oauth/gmail";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      const signinUrl = request.nextUrl.clone();
      signinUrl.pathname = "/signin";
      const referer = request.headers.get("referer");
      let redirectTarget = "/onboarding";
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

    const authUrl = getGmailAuthUrl();
    return NextResponse.redirect(authUrl);
  } catch (error) {
    console.error("Error initiating Gmail OAuth:", error);
    return NextResponse.json(
      { error: "Failed to initiate Gmail connection" },
      { status: 500 }
    );
  }
}

