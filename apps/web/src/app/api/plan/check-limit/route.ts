import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { PLAN_LIMITS, hasReachedLimit, getUpgradeMessage } from "@/lib/plan-limits";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { limitType } = body;

    if (!limitType) {
      return NextResponse.json(
        { error: "limitType is required" },
        { status: 400 }
      );
    }

    // Get user plan
    const { data: userData } = await supabase
      .from("users")
      .select("plan")
      .eq("id", user.id)
      .single();

    const plan = userData?.plan || "free";
    const limits = PLAN_LIMITS[plan as "free" | "ltd"];

    if (!limits || !(limitType in limits)) {
      return NextResponse.json(
        { error: "Invalid limitType" },
        { status: 400 }
      );
    }

    // Get current usage based on limitType
    let currentUsage = 0;

    switch (limitType) {
      case "maxEmailsPerDay": {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const { count } = await supabase
          .from("email_events")
          .select("*", { count: "exact" })
          .eq("type", "sent")
          .gte("timestamp", today.toISOString())
          .in(
            "lead_id",
            await supabase
              .from("leads")
              .select("id")
              .eq("user_id", user.id)
              .then((r) => r.data?.map((l) => l.id) || [])
          );

        currentUsage = count || 0;
        break;
      }

      case "maxLeadsPerMonth": {
        const firstDay = new Date();
        firstDay.setDate(1);
        firstDay.setHours(0, 0, 0, 0);

        const { count } = await supabase
          .from("leads")
          .select("*", { count: "exact" })
          .eq("user_id", user.id)
          .gte("created_at", firstDay.toISOString());

        currentUsage = count || 0;
        break;
      }

      case "maxSequences": {
        const { count } = await supabase
          .from("email_sequences")
          .select("*", { count: "exact" })
          .eq("user_id", user.id);

        currentUsage = count || 0;
        break;
      }

      case "maxIntegrations": {
        const { count } = await supabase
          .from("oauth_connections")
          .select("*", { count: "exact" })
          .eq("user_id", user.id);

        currentUsage = count || 0;
        break;
      }
    }

    const limit = limits[limitType as keyof typeof limits] as number;
    const hasReached = hasReachedLimit(
      plan as "free" | "ltd",
      limitType as keyof typeof limits,
      currentUsage
    );

    return NextResponse.json({
      hasReached,
      currentUsage,
      limit,
      plan,
      message: hasReached
        ? getUpgradeMessage(limitType, plan as "free" | "ltd")
        : null,
    });
  } catch (error) {
    console.error("Error checking limit:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

