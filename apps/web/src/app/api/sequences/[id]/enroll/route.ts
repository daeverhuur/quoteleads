import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const enrollSchema = z.object({
  lead_ids: z.array(z.string()).min(1),
});

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = enrollSchema.parse(body);

    // Verify sequence exists and belongs to user
    const { data: sequence } = await supabase
      .from("email_sequences")
      .select("*")
      .eq("id", params.id)
      .eq("user_id", user.id)
      .single();

    if (!sequence) {
      return NextResponse.json(
        { error: "Sequence not found" },
        { status: 404 }
      );
    }

    // Check plan limit
    const { data: user_data } = await supabase
      .from("users")
      .select("plan")
      .eq("id", user.id)
      .single();

    const isDraftLimitReached = await checkDraftLimit(supabase, user.id, user_data?.plan || "free");
    if (isDraftLimitReached) {
      return NextResponse.json(
        { error: "Draft limit reached for your plan" },
        { status: 429 }
      );
    }

    // Get sequence steps and verify leads exist
    const { data: leads, error: leadsError } = await supabase
      .from("leads")
      .select("id")
      .eq("user_id", user.id)
      .in("id", validatedData.lead_ids);

    if (leadsError || !leads || leads.length === 0) {
      return NextResponse.json(
        { error: "Some leads not found or don't belong to your account" },
        { status: 400 }
      );
    }

    // Create drafts for each lead and each step
    const draftsToCreate = [];
    for (const step of sequence.steps || []) {
      for (const lead of leads) {
        draftsToCreate.push({
          user_id: user.id,
          lead_id: lead.id,
          sequence_id: sequence.id,
          step_number: step.step_number,
          subject: step.subject,
          body: step.body,
          ai_generated: true,
          ai_confidence: 75,
          status: "pending",
        });
      }
    }

    const { data: drafts, error } = await supabase
      .from("email_drafts")
      .insert(draftsToCreate)
      .select();

    if (error) {
      console.error("Insert error:", error);
      return NextResponse.json(
        { error: "Failed to enroll leads" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Leads enrolled successfully",
      drafts_created: drafts?.length || 0,
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error enrolling leads:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function checkDraftLimit(supabase: any, userId: string, plan: string): Promise<boolean> {
  const limits = {
    free: 5,
    ltd: 500,
  };

  const limit = limits[plan as keyof typeof limits] || limits.free;

  const { count } = await supabase
    .from("email_drafts")
    .select("*", { count: "exact" })
    .eq("user_id", userId)
    .eq("status", "pending");

  return (count || 0) >= limit;
}

