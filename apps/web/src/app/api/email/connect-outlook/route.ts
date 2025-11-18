import { NextRequest, NextResponse } from "next/server";
import { getOutlookAuthUrl } from "@/lib/oauth/outlook";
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

    const authUrl = getOutlookAuthUrl();
    return NextResponse.redirect(authUrl);
  } catch (error) {
    console.error("Error initiating Outlook OAuth:", error);
    return NextResponse.json(
      { error: "Failed to initiate Outlook connection" },
      { status: 500 }
    );
  }
}

