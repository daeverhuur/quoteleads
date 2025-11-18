import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { searchLeads } from "@/lib/integrations/lead-enrichment";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse request body
    const body = await request.json();
    const { industry, location, company_size } = body;

    if (!industry || !location) {
      return NextResponse.json(
        { error: "Industry and location are required" },
        { status: 400 }
      );
    }

    // Validate plan (free plan limited to 5 leads total)
    const { data: userData } = await supabase
      .from("users")
      .select("plan")
      .eq("id", user.id)
      .single();

    const maxLeads = userData?.plan === "ltd" ? 500 : 100;

    // Check current lead count
    const { count: currentCount } = await supabase
      .from("leads")
      .select("*", { count: "exact" })
      .eq("user_id", user.id);

    if ((currentCount || 0) >= maxLeads) {
      return NextResponse.json(
        { 
          error: `Lead limit reached for your plan (${maxLeads} leads)` 
        },
        { status: 402 }
      );
    }

    // Search for leads using enrichment API
    const foundLeads = await searchLeads({
      industry,
      location,
      company_size,
      limit: Math.min(20, maxLeads - (currentCount || 0)),
    });

    // Deduplicate with existing leads
    const existingEmails = await supabase
      .from("leads")
      .select("email")
      .eq("user_id", user.id);

    const existingEmailSet = new Set(
      existingEmails.data?.map(l => l.email.toLowerCase()) || []
    );

    const newLeads = foundLeads.filter(
      lead => !existingEmailSet.has(lead.email.toLowerCase())
    );

    if (newLeads.length === 0) {
      return NextResponse.json({
        success: true,
        leads_discovered: 0,
        message: "No new leads found (all similar leads already in database)",
      });
    }

    // Save leads to database
    const leadsToInsert = newLeads.map((lead) => ({
      user_id: user.id,
      company_name: lead.company_name,
      contact_name: `${lead.first_name} ${lead.last_name}`.trim(),
      email: lead.email,
      phone: lead.phone,
      industry: lead.industry,
      location: lead.location,
      company_size: lead.company_size,
      score: 70, // Default score for enriched leads
      status: "new",
      source: "enrichment",
    }));

    const { data: insertedLeads, error: insertError } = await supabase
      .from("leads")
      .insert(leadsToInsert)
      .select();

    if (insertError) {
      console.error("Insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save leads" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      leads_discovered: insertedLeads?.length || 0,
      leads: insertedLeads,
    });
  } catch (error) {
    console.error("Error discovering leads:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

