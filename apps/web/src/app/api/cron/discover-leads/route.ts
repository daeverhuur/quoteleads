import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { searchLeads } from "@/lib/integrations/lead-enrichment";

/**
 * Daily cron job to discover leads for users with criteria set
 * Called by Vercel cron at 9 AM UTC daily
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

    // Get all users with lead criteria set
    const { data: userCriteria, error: criteriaError } = await supabase
      .from("lead_criteria")
      .select("user_id, industries, locations, company_sizes");

    if (criteriaError) {
      console.error("Error fetching criteria:", criteriaError);
      return NextResponse.json(
        { error: "Failed to fetch criteria" },
        { status: 500 }
      );
    }

    let leadsDiscovered = 0;
    const results = [];

    for (const criteria of userCriteria || []) {
      try {
        // Get user's current lead count
        const { count: currentCount } = await supabase
          .from("leads")
          .select("*", { count: "exact" })
          .eq("user_id", criteria.user_id);

        // Get user's plan
        const { data: userData } = await supabase
          .from("users")
          .select("plan")
          .eq("id", criteria.user_id)
          .single();

        const maxLeads = userData?.plan === "ltd" ? 500 : 100;

        if ((currentCount || 0) >= maxLeads) {
          results.push({
            user_id: criteria.user_id,
            status: "skipped",
            reason: "Lead limit reached",
          });
          continue;
        }

        // Search for leads
        const industries = criteria.industries || [];
        const locations = criteria.locations || [];

        if (industries.length === 0 || locations.length === 0) {
          results.push({
            user_id: criteria.user_id,
            status: "skipped",
            reason: "No criteria set",
          });
          continue;
        }

        // Discover leads for each industry/location combination
        for (const industry of industries) {
          for (const location of locations) {
            const foundLeads = await searchLeads({
              industry,
              location,
              limit: 5,
            });

            // Deduplicate
            const existingEmails = await supabase
              .from("leads")
              .select("email")
              .eq("user_id", criteria.user_id);

            const existingEmailSet = new Set(
              existingEmails.data?.map(l => l.email.toLowerCase()) || []
            );

            const newLeads = foundLeads.filter(
              lead => !existingEmailSet.has(lead.email.toLowerCase())
            );

            if (newLeads.length > 0) {
              const leadsToInsert = newLeads.map((lead) => ({
                user_id: criteria.user_id,
                company_name: lead.company_name,
                contact_name: `${lead.first_name} ${lead.last_name}`.trim(),
                email: lead.email,
                phone: lead.phone,
                industry: lead.industry,
                location: lead.location,
                company_size: lead.company_size,
                score: 70,
                status: "new",
                source: "cron_discovery",
              }));

              const { error: insertError } = await supabase
                .from("leads")
                .insert(leadsToInsert);

              if (!insertError) {
                leadsDiscovered += newLeads.length;
              }
            }
          }
        }

        results.push({
          user_id: criteria.user_id,
          status: "success",
          leads_discovered: leadsDiscovered,
        });
      } catch (error) {
        console.error(`Error processing user ${criteria.user_id}:`, error);
        results.push({
          user_id: criteria.user_id,
          status: "error",
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    return NextResponse.json({
      success: true,
      total_leads_discovered: leadsDiscovered,
      results,
    });
  } catch (error) {
    console.error("Cron job error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

