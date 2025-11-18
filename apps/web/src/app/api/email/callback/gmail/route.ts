import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { exchangeGmailCode, fetchGmailMessages } from "@/lib/oauth/gmail";
import { analyzeEmailStyle } from "@/lib/ai/email-style-learning";
import { OpenAI } from "openai";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/onboarding?error=gmail_auth_failed`
    );
  }

  if (!code) {
    return NextResponse.json(
      { error: "Missing authorization code" },
      { status: 400 }
    );
  }

  try {
    const supabase = await createClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/auth/signin`
      );
    }

    // Exchange code for tokens
    const tokens = await exchangeGmailCode(code);

    // Fetch Gmail messages
    const emails = await fetchGmailMessages(tokens.access_token);

    if (emails.length < 3) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/onboarding?error=insufficient_emails&email_count=${emails.length}`
      );
    }

    // Analyze email style
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const styleAnalysis = await analyzeEmailStyle(emails, openai);

    // Store tokens and analysis in Supabase
    const { error: updateError } = await supabase
      .from("users")
      .update({
        gmail_token: tokens.access_token,
        email_provider: "gmail",
        email_style_learned: true,
        email_style_confidence: styleAnalysis.confidence,
      })
      .eq("id", user.id);

    if (updateError) {
      console.error("Error updating user:", updateError);
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/onboarding?error=storage_failed`
      );
    }

    // Store email samples for reference
    if (emails.length > 0) {
      const { error: samplesError } = await supabase
        .from("email_samples")
        .insert(
          emails.slice(0, 5).map((email, idx) => ({
            user_id: user.id,
            content: email,
            source: "gmail",
            created_at: new Date().toISOString(),
          }))
        );

      if (samplesError) {
        console.error("Error storing email samples:", samplesError);
      }
    }

    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/onboarding?step=4&email_style_confidence=${styleAnalysis.confidence}`
    );
  } catch (error) {
    console.error("Error in Gmail callback:", error);
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/onboarding?error=callback_failed`
    );
  }
}

