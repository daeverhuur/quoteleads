import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Query parameters
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "pending";
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Get pending drafts for approval
    const { data: drafts, count, error } = await supabase
      .from("email_drafts")
      .select(
        `
        id,
        lead_id,
        sequence_id,
        subject,
        body,
        status,
        ai_confidence,
        created_at,
        leads (
          id,
          company_name,
          contact_name,
          email,
          industry,
          location,
          score
        )
      `,
        { count: "exact" }
      )
      .eq("user_id", user.id)
      .eq("status", status)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error("Query error:", error);
      return NextResponse.json(
        { error: "Failed to fetch drafts" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      drafts,
      total: count,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching drafts:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { draft_id, status, edited_body } = body;

    if (!draft_id || !status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify draft belongs to user
    const { data: draft, error: fetchError } = await supabase
      .from("email_drafts")
      .select("user_id")
      .eq("id", draft_id)
      .single();

    if (fetchError || !draft || draft.user_id !== user.id) {
      return NextResponse.json(
        { error: "Draft not found or unauthorized" },
        { status: 404 }
      );
    }

    // Update draft
    const updateData: any = { status };
    if (edited_body) {
      updateData.body = edited_body;
      updateData.edited_by_user = true;
    }
    if (status === "approved") {
      updateData.approved_at = new Date();
    }

    const { data: updatedDraft, error: updateError } = await supabase
      .from("email_drafts")
      .update(updateData)
      .eq("id", draft_id)
      .select();

    if (updateError) {
      console.error("Update error:", updateError);
      return NextResponse.json(
        { error: "Failed to update draft" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      draft: updatedDraft?.[0],
    });
  } catch (error) {
    console.error("Error updating draft:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

