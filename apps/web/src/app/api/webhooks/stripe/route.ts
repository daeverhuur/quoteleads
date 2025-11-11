import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Missing signature or webhook secret" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    console.error("Webhook signature verification failed:", error);
    return NextResponse.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        if (session.payment_status === "paid") {
          // Get Supabase UID from metadata
          const supabaseUid = session.metadata?.supabase_uid;

          if (!supabaseUid) {
            console.error("No supabase_uid in session metadata");
            return NextResponse.json(
              { error: "Missing user ID in metadata" },
              { status: 400 }
            );
          }

          // Update user plan to 'ltd'
          const supabase = await createClient();
          const { error: updateError } = await supabase
            .from("users")
            .update({
              plan: "ltd",
              stripe_customer_id: session.customer as string,
            })
            .eq("id", supabaseUid);

          if (updateError) {
            console.error("Failed to update user plan:", updateError);
            return NextResponse.json(
              { error: "Failed to update user plan" },
              { status: 500 }
            );
          }

          console.log(`User ${supabaseUid} upgraded to LTD plan`);
        }
        break;
      }

      case "charge.refunded": {
        const charge = event.data.object as Stripe.Charge;
        const customerId = charge.customer as string;

        if (customerId) {
          // Find user by Stripe customer ID and downgrade to free
          const supabase = await createClient();
          const { error: updateError } = await supabase
            .from("users")
            .update({ plan: "free" })
            .eq("stripe_customer_id", customerId);

          if (updateError) {
            console.error("Failed to downgrade user plan:", updateError);
          } else {
            console.log(`User with customer ${customerId} refunded and downgraded to free`);
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

