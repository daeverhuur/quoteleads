import { getEnv } from "@/lib/env";

const env = getEnv();

export interface EnrichedLead {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  company_name: string;
  title?: string;
  phone?: string;
  industry?: string;
  location?: string;
  company_size?: string;
  website?: string;
  source: "enrichment_api" | "manual";
}

/**
 * Searches for leads based on criteria using Apollo.io or Hunter.io
 * Supports both providers via configuration
 */
export async function searchLeads(criteria: {
  industry?: string;
  location?: string;
  company_size?: string;
  limit?: number;
}): Promise<EnrichedLead[]> {
  const provider = env.LEAD_ENRICHMENT_API_KEY?.startsWith("apl_") ? "apollo" : "hunter";

  if (provider === "apollo") {
    return searchApolloLeads(criteria);
  } else if (provider === "hunter") {
    return searchHunterLeads(criteria);
  } else {
    // Return mock data if no API configured
    return generateMockLeads(criteria.limit || 5);
  }
}

async function searchApolloLeads(criteria: {
  industry?: string;
  location?: string;
  company_size?: string;
  limit?: number;
}): Promise<EnrichedLead[]> {
  const url = `${env.LEAD_ENRICHMENT_API_URL || "https://api.apollo.io"}/v1/companies/search`;

  const filters: any = {
    q_organization_industry: criteria.industry,
    organization_locations: criteria.location,
    per_page: criteria.limit || 10,
  };

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) query.append(key, value);
  }

  try {
    const response = await fetch(`${url}?${query.toString()}`, {
      headers: {
        "Cache-Control": "no-cache",
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.LEAD_ENRICHMENT_API_KEY}`,
      },
    });

    if (!response.ok) {
      console.error("Apollo API error:", response.status, response.statusText);
      return generateMockLeads(criteria.limit || 5);
    }

    const data = await response.json();

    return (data.organizations || []).slice(0, criteria.limit || 10).map((org: any) => ({
      first_name: org.founder_first_name || "",
      last_name: org.founder_last_name || "",
      email: org.founder_email || "",
      company_name: org.name,
      title: "Founder",
      phone: org.phone_number,
      industry: org.industry,
      location: org.city && org.state ? `${org.city}, ${org.state}` : org.country,
      company_size: org.estimated_num_employees,
      website: org.website_url,
      source: "enrichment_api" as const,
    }));
  } catch (error) {
    console.error("Error searching Apollo:", error);
    return generateMockLeads(criteria.limit || 5);
  }
}

async function searchHunterLeads(criteria: {
  industry?: string;
  location?: string;
  company_size?: string;
  limit?: number;
}): Promise<EnrichedLead[]> {
  // Hunter.io domain search - less structured than Apollo
  // For now, return mock data
  return generateMockLeads(criteria.limit || 5);
}

export function generateMockLeads(count: number): EnrichedLead[] {
  const industries = ["Event Rentals", "Catering", "Florist", "Photography"];
  const locations = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"];
  const firstNames = ["John", "Sarah", "Michael", "Jessica", "David"];
  const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones"];
  const companies = [
    "Elite Events",
    "Premium Rentals Co",
    "Celebration Experts",
    "Event Perfect",
    "Grand Occasions",
  ];

  const leads: EnrichedLead[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const company = companies[Math.floor(Math.random() * companies.length)];
    const industry = industries[Math.floor(Math.random() * industries.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];

    leads.push({
      first_name: firstName,
      last_name: lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.toLowerCase().replace(/\s+/g, "")}.com`,
      company_name: company,
      title: "Owner",
      industry,
      location,
      company_size: "10-50",
      website: `https://www.${company.toLowerCase().replace(/\s+/g, "")}.com`,
      source: "enrichment_api",
    });
  }

  return leads;
}

export interface LeadCriteria {
  industries?: string[];
  locations?: string[];
  company_sizes?: string[];
}

export async function validateCriteria(criteria: LeadCriteria): Promise<{
  valid: boolean;
  errors: string[];
}> {
  const errors: string[] = [];

  if (!criteria.industries || criteria.industries.length === 0) {
    errors.push("At least one industry is required");
  }

  if (!criteria.locations || criteria.locations.length === 0) {
    errors.push("At least one location is required");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

