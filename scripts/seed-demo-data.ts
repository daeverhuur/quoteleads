#!/usr/bin/env ts-node
/**
 * Seed demo data for testing
 * Usage: npx ts-node scripts/seed-demo-data.ts
 * 
 * Note: Requires authenticated Supabase access
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("❌ Missing Supabase environment variables");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedDemoData() {
  console.log("🌱 Seeding demo data...\n");

  try {
    // Create demo user
    const { data: userData, error: userError } = await supabase.auth.admin.createUser({
      email: "demo@quoteleads.ai",
      password: "DemoPassword123!",
      email_confirm: true,
    });

    if (userError) {
      console.error("Error creating user:", userError);
      return;
    }

    const userId = userData.user?.id;
    console.log(`✅ Created demo user: ${userId}`);

    if (!userId) return;

    // Insert user profile
    const { error: profileError } = await supabase.from("users").insert({
      id: userId,
      email: "demo@quoteleads.ai",
      name: "Demo User",
      plan: "ltd",
    });

    if (profileError) console.error("Error creating profile:", profileError);
    else console.log("✅ Created user profile");

    // Insert demo leads
    const demoLeads = [
      {
        user_id: userId,
        company_name: "Elite Event Rentals",
        contact_name: "John Smith",
        email: "john@eliterentals.com",
        phone: "+1-555-0101",
        industry: "Event Rentals",
        location: "New York, NY",
        company_size: "10-50",
        score: 85,
        status: "new",
        source: "demo",
      },
      {
        user_id: userId,
        company_name: "Premium Catering Co",
        contact_name: "Sarah Johnson",
        email: "sarah@premiumcatering.com",
        phone: "+1-555-0102",
        industry: "Catering",
        location: "Los Angeles, CA",
        company_size: "5-10",
        score: 72,
        status: "new",
        source: "demo",
      },
      {
        user_id: userId,
        company_name: "Celebration Experts",
        contact_name: "Michael Brown",
        email: "michael@celebexperts.com",
        phone: "+1-555-0103",
        industry: "Event Planning",
        location: "Chicago, IL",
        company_size: "20-50",
        score: 78,
        status: "contacted",
        source: "demo",
      },
    ];

    const { error: leadsError } = await supabase
      .from("leads")
      .insert(demoLeads);

    if (leadsError) console.error("Error creating leads:", leadsError);
    else console.log(`✅ Created ${demoLeads.length} demo leads`);

    // Insert demo sequence
    const { data: sequenceData, error: sequenceError } = await supabase
      .from("email_sequences")
      .insert({
        user_id: userId,
        name: "Demo Cold Outreach",
        template_type: "cold",
        steps: [
          {
            step_number: 1,
            subject: "Quick question about {company_name}",
            body: "Hi {contact_name}, I've been following {company_name} and am impressed with your work.\n\nI thought of you because we've helped similar companies like yours streamline their operations.\n\nWould you be open to a quick 15-min call?\n\nBest regards",
          },
        ],
      })
      .select();

    if (sequenceError) console.error("Error creating sequence:", sequenceError);
    else console.log("✅ Created demo sequence");

    // Insert lead criteria
    const { error: criteriaError } = await supabase
      .from("lead_criteria")
      .insert({
        user_id: userId,
        industries: ["Event Rentals", "Catering", "Event Planning"],
        locations: ["New York", "Los Angeles", "Chicago"],
        company_sizes: ["5-50"],
      });

    if (criteriaError) console.error("Error creating criteria:", criteriaError);
    else console.log("✅ Created lead discovery criteria");

    console.log("\n✅ Demo data seeded successfully!");
    console.log("\nLogin with:");
    console.log("  Email: demo@quoteleads.ai");
    console.log("  Password: DemoPassword123!");
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
}

seedDemoData();

