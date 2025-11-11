import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { Resend } from "resend";
import { sendEmail, validateEmail } from "@/lib/email/resend-sender";

const resendClient = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { draft_id } = body;

    if (!draft_id) {
      return NextResponse.json(
        { error: "draft_id is required" },
        { status: 400 }
      );
    }

    // Get draft with lead info
    const { data: draft, error: draftError } = await supabase
      .from("email_drafts")
      .select(
        `
        id,
        user_id,
        lead_id,
        subject,
        body,
        status,
        leads (
          id,
          company_name,
          contact_name,
          email
        )
      `
      )
      .eq("id", draft_id)
      .single();

    if (draftError || !draft) {
      return NextResponse.json(
        { error: "Draft not found" },
        { status: 404 }
      );
    }

    // Verify ownership and draft is approved
    if (draft.user_id !== user.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    if (draft.status !== "approved") {
      return NextResponse.json(
        { error: "Draft must be approved before sending" },
        { status: 400 }
      );
    }

    const lead = draft.leads as any;
    if (!lead || !lead.email) {
      return NextResponse.json(
        { error: "Lead email not found" },
        { status: 400 }
      );
    }

    // Validate email
    if (!validateEmail(lead.email)) {
      return NextResponse.json(
        { error: "Invalid lead email address" },
        { status: 400 }
      );
    }

    // Check sending limits (50 per day for LTD)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { count: sentToday } = await supabase
      .from("email_events")
      .select("*", { count: "exact" })
      .eq("type", "sent")
      .gte(
        "timestamp",
        today.toISOString()
      )
      .in(
        "lead_id",
        await supabase
          .from("leads")
          .select("id")
          .eq("user_id", user.id)
          .then((r) => r.data?.map((l) => l.id) || [])
      );

    const { data: userData } = await supabase
      .from("users")
      .select("plan")
      .eq("id", user.id)
      .single();

    const dailyLimit = userData?.plan === "ltd" ? 50 : 5;
    if ((sentToday || 0) >= dailyLimit) {
      return NextResponse.json(
        { error: `Daily sending limit reached (${dailyLimit} emails/day)` },
        { status: 429 }
      );
    }

    // Send email
    const result = await sendEmail(
      {
        to: lead.email,
        subject: draft.subject,
        body: draft.body,
        replyTo: user.email,
      },
      resendClient
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to send email" },
        { status: 500 }
      );
    }

    // Update draft status
    await supabase
      .from("email_drafts")
      .update({ status: "sent" })
      .eq("id", draft_id);

    // Create email event
    const { error: eventError } = await supabase
      .from("email_events")
      .insert([
        {
          lead_id: lead.id,
          draft_id: draft_id,
          type: "sent",
          metadata: {
            resend_message_id: result.messageId,
            sent_at: new Date().toISOString(),
          },
        },
      ]);

    if (eventError) {
      console.error("Failed to create email event:", eventError);
    }

    return NextResponse.json({
      success: true,
      messageId: result.messageId,
      message: "Email sent successfully!",
    });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

