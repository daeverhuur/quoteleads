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

    const { searchParams } = new URL(request.url);
    const draftId = searchParams.get("draft_id");

    if (!draftId) {
      return NextResponse.json(
        { error: "draft_id is required" },
        { status: 400 }
      );
    }

    // Verify draft ownership
    const { data: draft } = await supabase
      .from("email_drafts")
      .select("user_id")
      .eq("id", draftId)
      .single();

    if (!draft || draft.user_id !== user.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    // Get engagement events
    const { data: events } = await supabase
      .from("email_events")
      .select("type, timestamp, metadata")
      .eq("draft_id", draftId)
      .order("timestamp", { ascending: false });

    // Calculate stats
    const stats = {
      sent: events?.filter((e) => e.type === "sent").length || 0,
      delivered: events?.filter((e) => e.type === "delivered").length || 0,
      opened: events?.filter((e) => e.type === "opened").length || 0,
      clicked: events?.filter((e) => e.type === "clicked").length || 0,
      replied: events?.filter((e) => e.type === "replied").length || 0,
      bounced: events?.filter((e) => e.type === "bounced").length || 0,
      complained: events?.filter((e) => e.type === "complained").length || 0,
    };

    // Calculate rates (if sent > 0)
    const rates =
      stats.sent > 0
        ? {
            deliveryRate: ((stats.delivered / stats.sent) * 100).toFixed(1),
            openRate: ((stats.opened / stats.sent) * 100).toFixed(1),
            clickRate: ((stats.clicked / stats.sent) * 100).toFixed(1),
            bounceRate: ((stats.bounced / stats.sent) * 100).toFixed(1),
          }
        : {
            deliveryRate: 0,
            openRate: 0,
            clickRate: 0,
            bounceRate: 0,
          };

    return NextResponse.json({
      stats,
      rates,
      events: events || [],
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

