import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const createSequenceSchema = z.object({
  name: z.string().min(1),
  template_type: z.enum(["cold", "followup", "nurture"]),
  steps: z.array(z.object({
    step_number: z.number(),
    subject: z.string(),
    body: z.string(),
    delay_hours: z.number().optional(),
  })).min(1),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Get sequences with stats
    const { data: sequences, error } = await supabase
      .from("email_sequences")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error("Query error:", error);
      return NextResponse.json(
        { error: "Failed to fetch sequences" },
        { status: 500 }
      );
    }

    // Get stats for each sequence
    const sequencesWithStats = await Promise.all(
      (sequences || []).map(async (seq) => {
        const { count: draftCount } = await supabase
          .from("email_drafts")
          .select("*", { count: "exact" })
          .eq("sequence_id", seq.id);

        const { count: sentCount } = await supabase
          .from("email_drafts")
          .select("*", { count: "exact" })
          .eq("sequence_id", seq.id)
          .eq("status", "sent");

        return {
          ...seq,
          draft_count: draftCount || 0,
          sent_count: sentCount || 0,
        };
      })
    );

    return NextResponse.json({
      sequences: sequencesWithStats,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching sequences:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = createSequenceSchema.parse(body);

    // Create sequence
    const { data: sequence, error } = await supabase
      .from("email_sequences")
      .insert({
        user_id: user.id,
        name: validatedData.name,
        template_type: validatedData.template_type,
        steps: validatedData.steps,
        active: true,
      })
      .select()
      .single();

    if (error) {
      console.error("Insert error:", error);
      return NextResponse.json(
        { error: "Failed to create sequence" },
        { status: 500 }
      );
    }

    return NextResponse.json(sequence, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating sequence:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

