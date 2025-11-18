import { env } from "@/lib/env";

const DEFAULT_RENTMAN_API_URL = "https://api.rentman.eu/v1";
const RENTMAN_API_BASE_URL = (env.RENTMAN_API_URL ?? DEFAULT_RENTMAN_API_URL).replace(
  /\/$/,
  ""
);

function buildRentmanUrl(path: string, params?: URLSearchParams): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${RENTMAN_API_BASE_URL}${normalizedPath}`;
  return params ? `${url}?${params.toString()}` : url;
}

export interface RentmanCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  country?: string;
  website?: string;
}

export interface RentmanAuthTokens {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}

/**
 * Generate Rentman OAuth authorization URL
 */
export function getRentmanAuthorizationUrl(
  callbackUrl: string,
  state: string
): string {
  const params = new URLSearchParams({
    response_type: "code",
    client_id: env.RENTMAN_CLIENT_ID,
    redirect_uri: callbackUrl,
    scope: "resources:read users:read",
    state,
  });

  return `https://app.rentman.io/oauth/authorize?${params.toString()}`;
}

/**
 * Exchange authorization code for access tokens
 */
export async function exchangeRentmanAuthCode(
  code: string,
  callbackUrl: string
): Promise<RentmanAuthTokens> {
  const params = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    client_id: env.RENTMAN_CLIENT_ID,
    client_secret: env.RENTMAN_CLIENT_SECRET,
    redirect_uri: callbackUrl,
  });

  const response = await fetch("https://app.rentman.io/oauth/token", {
    method: "POST",
    body: params.toString(),
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to exchange Rentman auth code: ${error}`);
  }

  return response.json();
}

/**
 * Refresh Rentman access token
 */
export async function refreshRentmanAccessToken(
  refreshToken: string
): Promise<RentmanAuthTokens> {
  const params = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: env.RENTMAN_CLIENT_ID,
    client_secret: env.RENTMAN_CLIENT_SECRET,
  });

  const response = await fetch("https://app.rentman.io/oauth/token", {
    method: "POST",
    body: params.toString(),
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to refresh Rentman access token");
  }

  return response.json();
}

/**
 * Fetch customers from Rentman
 */
export async function fetchRentmanCustomers(
  accessToken: string,
  page = 1,
  limit = 100
): Promise<{ customers: RentmanCustomer[]; total: number }> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  const response = await fetch(buildRentmanUrl("/resources/customers", params), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Rentman token expired");
    }
    throw new Error("Failed to fetch Rentman customers");
  }

  const data = await response.json();

  return {
    customers: data.data || [],
    total: data.meta?.total || 0,
  };
}

/**
 * Validate Rentman connection by fetching a single customer
 */
export async function validateRentmanConnection(
  accessToken: string
): Promise<boolean> {
  try {
    const response = await fetch(
      buildRentmanUrl("/resources/customers", new URLSearchParams({ limit: "1" })),
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.ok;
  } catch (error) {
    console.error("Rentman validation error:", error);
    return false;
  }
}

/**
 * Calculate customer quality score for lead discovery
 * Based on: email presence, contact info completeness, website, engagement
 */
export function scoreRentmanCustomer(customer: RentmanCustomer): number {
  let score = 0;

  // Has email (+30)
  if (customer.email) score += 30;

  // Has phone (+15)
  if (customer.phone) score += 15;

  // Has complete address (+20)
  if (customer.address && customer.city && customer.country) score += 20;

  // Has website (+15)
  if (customer.website) score += 15;

  // Has all contact fields (+20)
  if (customer.email && customer.phone && customer.address && customer.website)
    score += 20;

  return Math.min(score, 100);
}

