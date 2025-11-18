import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const criteriaSchema = z.object({
  industries: z.array(z.string()).optional(),
  locations: z.array(z.string()).optional(),
  company_sizes: z.array(z.string()).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: criteria, error } = await supabase
      .from("lead_criteria")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (error && error.code !== "PGRST116") { // PGRST116 = no rows found
      console.error("Query error:", error);
      return NextResponse.json(
        { error: "Failed to fetch criteria" },
        { status: 500 }
      );
    }

    if (!criteria) {
      // Return default criteria
      return NextResponse.json({
        industries: [],
        locations: [],
        company_sizes: [],
      });
    }

    return NextResponse.json(criteria);
  } catch (error) {
    console.error("Error fetching criteria:", error);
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
    const validatedData = criteriaSchema.parse(body);

    // Check if criteria already exists
    const { data: existing } = await supabase
      .from("lead_criteria")
      .select("id")
      .eq("user_id", user.id)
      .single();

    let result;

    if (existing) {
      // Update existing
      result = await supabase
        .from("lead_criteria")
        .update({
          ...validatedData,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)
        .select()
        .single();
    } else {
      // Create new
      result = await supabase
        .from("lead_criteria")
        .insert({
          user_id: user.id,
          ...validatedData,
        })
        .select()
        .single();
    }

    if (result.error) {
      console.error("Insert/Update error:", result.error);
      return NextResponse.json(
        { error: "Failed to save criteria" },
        { status: 500 }
      );
    }

    return NextResponse.json(result.data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error saving criteria:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

