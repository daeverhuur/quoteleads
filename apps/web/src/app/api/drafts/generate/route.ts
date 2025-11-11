import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { OpenAI } from "openai";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { lead_ids, sequence_id } = body;

    if (!lead_ids || !Array.isArray(lead_ids) || lead_ids.length === 0) {
      return NextResponse.json(
        { error: "lead_ids must be a non-empty array" },
        { status: 400 }
      );
    }

    // Get OpenAI client from env
    const openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Get user's email style
    const { data: emailStyleData } = await supabase
      .from("users")
      .select(
        "email_style_learned, email_style_confidence"
      )
      .eq("id", user.id)
      .single();

    // Get leads
    const { data: leads } = await supabase
      .from("leads")
      .select("*")
      .in("id", lead_ids)
      .eq("user_id", user.id);

    if (!leads || leads.length === 0) {
      return NextResponse.json(
        { error: "No leads found" },
        { status: 404 }
      );
    }

    // Generate drafts for each lead
    const drafts = [];

    for (const lead of leads) {
      try {
        // PLACEHOLDER: In production, would use actual email style learning
        const draftBody = `Hi ${lead.contact_name || "there"},

I noticed ${lead.company_name} is doing great work in ${lead.industry || "their industry"}.

We help companies like yours ${lead.industry ? `in ${lead.industry}` : ""} discover and engage with qualified leads more effectively.

Would you be open to a quick 15-minute conversation to see if there's a fit?

Looking forward to connecting.`;

        const draftSubject = `Quick thought on ${lead.company_name}`;
        const aiConfidence = emailStyleData?.email_style_learned ? 75 : 50;

        // Create draft in database
        const { data: draft, error: draftError } = await supabase
          .from("email_drafts")
          .insert([
            {
              user_id: user.id,
              lead_id: lead.id,
              sequence_id,
              subject: draftSubject,
              body: draftBody,
              ai_generated: true,
              ai_confidence: aiConfidence,
              status: "pending",
              edited_by_user: false,
            },
          ])
          .select();

        if (draftError) {
          console.error("Draft creation error:", draftError);
        } else if (draft && draft.length > 0) {
          drafts.push(draft[0]);
        }
      } catch (error) {
        console.error(`Error generating draft for lead ${lead.id}:`, error);
      }
    }

    if (drafts.length === 0) {
      return NextResponse.json(
        { error: "Failed to generate any drafts" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      drafts_generated: drafts.length,
      drafts,
      message: `Generated ${drafts.length} email draft(s). Review and approve in your Approval Queue.`,
    });
  } catch (error) {
    console.error("Error generating drafts:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

