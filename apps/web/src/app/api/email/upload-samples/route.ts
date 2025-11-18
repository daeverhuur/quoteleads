import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { validateEmailQuality } from "@/lib/ai/email-style-learning";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "No files provided" },
        { status: 400 }
      );
    }

    if (files.length > 5) {
      return NextResponse.json(
        { error: "Maximum 5 files allowed" },
        { status: 400 }
      );
    }

    const emailSamples: string[] = [];
    const errors: string[] = [];

    // Process each file
    for (const file of files) {
      try {
        const text = await file.text();
        const validation = validateEmailQuality(text);

        if (!validation.valid) {
          errors.push(`${file.name}: ${validation.reason}`);
          continue;
        }

        emailSamples.push(text);

        // Store file in Supabase Storage
        const timestamp = Date.now();
        const filename = `email-sample-${user.id}-${timestamp}-${Math.random()}.txt`;

        const { error: storageError } = await supabase.storage
          .from("email-samples")
          .upload(`${user.id}/${filename}`, file, {
            contentType: "text/plain",
          });

        if (storageError) {
          console.error("Storage error:", storageError);
          errors.push(`${file.name}: Failed to store file`);
          continue;
        }

        // Record in database
        await supabase.from("email_samples").insert({
          user_id: user.id,
          content: text,
          source: "manual",
          filename,
          created_at: new Date().toISOString(),
        });
      } catch (error) {
        console.error(`Error processing file ${file.name}:`, error);
        errors.push(`${file.name}: Failed to process`);
      }
    }

    if (emailSamples.length === 0) {
      return NextResponse.json(
        {
          error: "No valid email samples found",
          details: errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      samples_processed: emailSamples.length,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Error uploading samples:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

