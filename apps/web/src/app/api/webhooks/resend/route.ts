import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface ResendEvent {
  type: "email.sent" | "email.delivered" | "email.bounced" | "email.complained" | "email.opened" | "email.clicked";
  created_at: string;
  email_id: string;
  from: string;
  to: string;
  subject?: string;
  message_id?: string;
  bounce?: {
    type: string;
    timestamp: string;
  };
  click?: {
    link: string;
    timestamp: string;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as ResendEvent;

    if (!body.type || !body.email_id) {
      return NextResponse.json(
        { error: "Invalid webhook payload" },
        { status: 400 }
      );
    }

    // Map Resend event type to our email_events type
    const eventTypeMap: Record<string, string> = {
      "email.sent": "sent",
      "email.delivered": "delivered",
      "email.bounced": "bounced",
      "email.complained": "complained",
      "email.opened": "opened",
      "email.clicked": "clicked",
    };

    const eventType = eventTypeMap[body.type];

    if (!eventType) {
      console.log(`Unhandled Resend event type: ${body.type}`);
      return NextResponse.json({ received: true });
    }

    // Extract draft_id from email metadata if available
    // For now, we'll look it up by matching resend_message_id
    const supabase = await createClient();

    // Try to find the draft by email_id (Resend's email_id is our message_id)
    const { data: emailEvent } = await supabase
      .from("email_events")
      .select("lead_id, draft_id")
      .eq("metadata->resend_message_id", body.email_id)
      .limit(1)
      .single();

    if (!emailEvent) {
      console.warn(`Could not find email event for Resend ID: ${body.email_id}`);
      // Still return success so Resend doesn't retry
      return NextResponse.json({ received: true });
    }

    // Create new email event for this interaction
    const { error: insertError } = await supabase
      .from("email_events")
      .insert([
        {
          lead_id: emailEvent.lead_id,
          draft_id: emailEvent.draft_id,
          type: eventType,
          timestamp: new Date(body.created_at).toISOString(),
          metadata: {
            resend_email_id: body.email_id,
            resend_event_type: body.type,
            to: body.to,
            ...(body.click && { clicked_link: body.click.link }),
            ...(body.bounce && { bounce_type: body.bounce.type }),
          },
        },
      ]);

    if (insertError) {
      console.error("Failed to insert email event:", insertError);
      return NextResponse.json(
        { error: "Failed to store event" },
        { status: 500 }
      );
    }

    console.log(
      `Tracked ${eventType} for lead ${emailEvent.lead_id}, draft ${emailEvent.draft_id}`
    );

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Resend webhook error:", error);
    // Return success anyway to prevent Resend retries
    return NextResponse.json({ received: true });
  }
}

