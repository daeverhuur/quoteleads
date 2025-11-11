import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { discoverLeads } from "@/lib/ai/lead-discovery";
import { OpenAI } from "openai";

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
    const { industries, location, location_radius_km = 100, company_size_min, company_size_max } = body;

    // Validate plan (free plan limited to 5 leads total)
    const { data: userData } = await supabase
      .from("users")
      .select("plan")
      .eq("id", user.id)
      .single();

    if (userData?.plan === "free") {
      // Check if they've already discovered leads
      const { count } = await supabase
        .from("leads")
        .select("*", { count: "exact" })
        .eq("user_id", user.id);

      if ((count || 0) >= 5) {
        return NextResponse.json(
          { error: "Free plan limited to 5 leads. Upgrade to LTD for unlimited." },
          { status: 402 }
        );
      }
    }

    // Discover leads
    const leads = await discoverLeads({
      industries,
      location,
      location_radius_km,
      company_size_min,
      company_size_max,
    });

    // Save leads to database
    const leadsToInsert = leads.map((lead) => ({
      user_id: user.id,
      company_name: lead.company_name,
      contact_name: lead.contact_name,
      email: lead.email,
      phone: lead.phone,
      industry: lead.industry,
      location: lead.location,
      company_size: lead.company_size,
      score: Math.round(lead.score),
      status: "new",
      source: "discovery",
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

