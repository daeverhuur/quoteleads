import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Daily cron job to cleanup old email samples (older than 90 days)
 * Called by Vercel cron at 2 AM UTC daily
 */
export async function GET(request: NextRequest) {
  // Verify cron secret
  const cronSecret = request.headers.get("authorization");
  if (cronSecret !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const supabase = await createClient();

    // Calculate date 90 days ago
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    // Get old email samples
    const { data: oldSamples, error: fetchError } = await supabase
      .from("email_samples")
      .select("id, filename")
      .lt("created_at", ninetyDaysAgo.toISOString());

    if (fetchError) {
      console.error("Error fetching old samples:", fetchError);
      return NextResponse.json(
        { error: "Failed to fetch old samples" },
        { status: 500 }
      );
    }

    let deletedCount = 0;

    // Delete files from storage
    for (const sample of oldSamples || []) {
      try {
        if (sample.filename) {
          // Extract user_id from path
          const pathParts = sample.filename.split("/");
          if (pathParts.length >= 2) {
            const userId = pathParts[0];
            const filename = pathParts[1];

            const { error: storageError } = await supabase.storage
              .from("email-samples")
              .remove([`${userId}/${filename}`]);

            if (!storageError) {
              deletedCount++;
            }
          }
        }
      } catch (error) {
        console.error(`Error deleting file ${sample.filename}:`, error);
      }
    }

    // Delete records from database
    const { error: deleteError } = await supabase
      .from("email_samples")
      .delete()
      .lt("created_at", ninetyDaysAgo.toISOString());

    if (deleteError) {
      console.error("Error deleting samples from DB:", deleteError);
    }

    return NextResponse.json({
      success: true,
      samples_deleted: deletedCount,
      cutoff_date: ninetyDaysAgo.toISOString(),
    });
  } catch (error) {
    console.error("Cleanup job error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

