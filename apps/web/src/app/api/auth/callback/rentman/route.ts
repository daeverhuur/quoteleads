import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  exchangeRentmanAuthCode,
  fetchRentmanCustomers,
  scoreRentmanCustomer,
} from "@/lib/oauth/rentman";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    // Handle auth errors
    if (error) {
      return NextResponse.redirect(
        `${new URL(request.url).origin}/app?error=rentman_auth_failed&error_description=${encodeURIComponent(
          error
        )}`
      );
    }

    if (!code || !state) {
      return NextResponse.redirect(
        `${new URL(request.url).origin}/app?error=missing_auth_params`
      );
    }

    const supabase = await createClient();

    // Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.redirect(
        `${new URL(request.url).origin}/signin?error=unauthorized`
      );
    }

    // Verify state matches session (optional but recommended)
    const callbackUrl = `${new URL(request.url).origin}/api/auth/callback/rentman`;

    // Exchange code for tokens
    let tokens;
    try {
      tokens = await exchangeRentmanAuthCode(code, callbackUrl);
    } catch (error) {
      console.error("Rentman token exchange failed:", error);
      return NextResponse.redirect(
        `${new URL(request.url).origin}/app?error=token_exchange_failed`
      );
    }

    // Save Rentman connection to database
    const { error: updateError } = await supabase
      .from("oauth_connections")
      .insert([
        {
          user_id: user.id,
          provider: "rentman",
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token,
          expires_at: new Date(
            Date.now() + tokens.expires_in * 1000
          ).toISOString(),
          metadata: {
            connected_at: new Date().toISOString(),
          },
        },
      ]);

    if (updateError) {
      console.error("Failed to save Rentman connection:", updateError);
      return NextResponse.redirect(
        `${new URL(request.url).origin}/app?error=failed_to_save_connection`
      );
    }

    // Fetch and sync customers in the background
    // We do this async to not block the redirect
    syncRentmanCustomers(user.id, tokens.access_token).catch((error) => {
      console.error("Background customer sync failed:", error);
    });

    return NextResponse.redirect(`${new URL(request.url).origin}/app?connected=rentman`);
  } catch (error) {
    console.error("Rentman callback error:", error);
    return NextResponse.redirect(
      `${new URL(request.url).origin}/app?error=rentman_callback_failed`
    );
  }
}

/**
 * Sync Rentman customers in background
 */
async function syncRentmanCustomers(
  userId: string,
  accessToken: string
): Promise<void> {
  const supabase = await createClient();

  try {
    // Fetch all customers (paginated)
    let page = 1;
    let allCustomers = [];
    let total = 0;

    do {
      const { customers, total: pageTotal } = await fetchRentmanCustomers(
        accessToken,
        page,
        100
      );

      allCustomers.push(...customers);
      total = pageTotal;
      page++;
    } while (allCustomers.length < total);

    // Transform and score customers
    const customersToInsert = allCustomers.map((customer) => ({
      user_id: userId,
      external_id: customer.id,
      source: "rentman",
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company_name: customer.name,
      address: customer.address,
      city: customer.city,
      country: customer.country,
      website: customer.website,
      quality_score: scoreRentmanCustomer(customer),
      last_synced_at: new Date().toISOString(),
      metadata: {
        rentman_id: customer.id,
      },
    }));

    // Upsert customers (update if exists, insert if new)
    // Using user_id + external_id as unique key
    const { error: insertError } = await supabase
      .from("leads")
      .upsert(customersToInsert, {
        onConflict: "user_id, external_id",
      });

    if (insertError) {
      throw new Error(`Failed to sync customers: ${insertError.message}`);
    }

    console.log(
      `Synced ${customersToInsert.length} customers from Rentman for user ${userId}`
    );
  } catch (error) {
    console.error("Rentman customer sync error:", error);
    throw error;
  }
}

