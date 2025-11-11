import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user (optional - allow anonymous feedback)
    const { data: { user } } = await supabase.auth.getUser();

    const body = await request.json();
    const { type, title, description, email } = body;

    if (!type || !title || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate feedback type
    const validTypes = ["feature", "bug", "compliment", "idea"];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { error: "Invalid feedback type" },
        { status: 400 }
      );
    }

    // Save feedback to database
    const { error: insertError } = await supabase.from("feedback").insert([
      {
        user_id: user?.id || null,
        type,
        title,
        description,
        email: email || user?.email || null,
        created_at: new Date().toISOString(),
      },
    ]);

    if (insertError) {
      console.error("Failed to save feedback:", insertError);
      return NextResponse.json(
        { error: "Failed to save feedback" },
        { status: 500 }
      );
    }

    // Send email notification to admin (optional)
    // This would integrate with Resend or similar
    console.log(
      `New feedback received: ${type} - ${title} from ${email || user?.email || "anonymous"}`
    );

    return NextResponse.json({
      success: true,
      message: "Feedback submitted successfully",
    });
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET endpoint to fetch feedback (admin only - optional)
export async function GET(request: NextRequest) {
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

    // TODO: Check if user is admin
    // For now, only return their own feedback
    const { data: feedback } = await supabase
      .from("feedback")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    return NextResponse.json({
      feedback: feedback || [],
    });
  } catch (error) {
    console.error("Error fetching feedback:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

