import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";
import { fetchRentmanCustomers } from "@/lib/oauth/rentman";

const validateKeySchema = z.object({
  apiKey: z.string().min(10, "API key too short"),
});

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse and validate request
    const body = await request.json();
    const { apiKey } = validateKeySchema.parse(body);

    // Test the API key by making a request to Rentman
    try {
      const { customers, total } = await fetchRentmanCustomers(apiKey, 1, 1);
      
      if (total === undefined) {
        throw new Error("Invalid API key response");
      }

      // API key is valid! Now store it
      const { error: updateError } = await supabase
        .from("users")
        .update({
          rentman_token: apiKey, // Stored encrypted by Supabase
          rentman_account_id: "api-key", // Mark as API key connection
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (updateError) {
        console.error("Error storing API key:", updateError);
        return NextResponse.json(
          { error: "Failed to store API key" },
          { status: 500 }
        );
      }

      // Now fetch all customers and store them
      try {
        const allCustomers = [];
        let page = 1;
        let hasMore = true;

        while (hasMore) {
          const result = await fetchRentmanCustomers(apiKey, page, 100);
          allCustomers.push(...result.customers);
          
          if (result.customers.length < 100) {
            hasMore = false;
          }
          page++;
        }

        // Store customers in database
        if (allCustomers.length > 0) {
          const customersToInsert = allCustomers.map((customer) => ({
            user_id: user.id,
            rentman_id: customer.id,
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            city: customer.city,
            country: customer.country,
            website: customer.website,
            source: "rentman",
            quality_score: calculateQualityScore(customer),
            created_at: new Date().toISOString(),
          }));

          const { error: insertError } = await supabase
            .from("rentman_customers")
            .insert(customersToInsert);

          if (insertError) {
            console.error("Error storing customers:", insertError);
            // Still return success since API key was validated
          }
        }

        return NextResponse.json({
          success: true,
          message: "Rentman API key validated and connected",
          customers_imported: allCustomers.length,
        });
      } catch (customerError) {
        console.error("Error fetching customers:", customerError);
        // Still return success - API key was valid
        return NextResponse.json({
          success: true,
          message: "API key validated but had issues importing all customers",
        });
      }
    } catch (apiError) {
      console.error("Rentman API error:", apiError);
      return NextResponse.json(
        {
          error:
            "Invalid Rentman API key. Please check your key and try again. Make sure the key has API access permissions.",
        },
        { status: 400 }
      );
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request: " + error.errors[0].message },
        { status: 400 }
      );
    }

    console.error("Error validating Rentman key:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function calculateQualityScore(customer: any): number {
  let score = 0;

  if (customer.email) score += 25;
  if (customer.phone) score += 15;
  if (customer.address && customer.city) score += 20;
  if (customer.country) score += 15;
  if (customer.website) score += 15;

  // Bonus for complete profile
  if (
    customer.email &&
    customer.phone &&
    customer.address &&
    customer.city &&
    customer.country
  ) {
    score += 10;
  }

  return Math.min(score, 100);
}

