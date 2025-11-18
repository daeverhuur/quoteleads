import "server-only";
import { z } from "zod";

const envSchema = z.object({
  // Supabase
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),

  // Stripe
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_LTD_PRICE_ID: z.string().optional(),

  // Resend
  RESEND_API_KEY: z.string().optional(),

  // OpenAI
  OPENAI_API_KEY: z.string().optional(),

  // OAuth
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  MICROSOFT_CLIENT_ID: z.string().optional(),
  MICROSOFT_CLIENT_SECRET: z.string().optional(),
  RENTMAN_CLIENT_ID: z.string().optional(),
  RENTMAN_CLIENT_SECRET: z.string().optional(),

  // Optional
  LEAD_ENRICHMENT_API_KEY: z.string().optional(),
  LEAD_ENRICHMENT_API_URL: z.string().url().optional(),
  RENTMAN_API_URL: z.string().url().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
});

export type Env = z.infer<typeof envSchema>;

let cachedEnv: Env | null = null;

export function getEnv(): Env {
  if (cachedEnv) return cachedEnv;

  const result = envSchema.safeParse(process.env);
  
  if (!result.success) {
    // In development, just log warnings, don't throw
    if (process.env.NODE_ENV === "development") {
      console.warn("Missing or invalid environment variables:");
      result.error.issues.forEach((issue) => {
        console.warn(`  ⚠️  ${issue.path.join(".")}: ${issue.message}`);
      });
      cachedEnv = {} as Env;
      return cachedEnv;
    }

    // In production, throw
    throw new Error("Invalid environment variables");
  }

  cachedEnv = result.data;
  return cachedEnv;
}

// Use this to get environment variables
export const env = getEnv();

/**
 * Verify that all required env vars are present
 * Call this before starting the app in production
 */
export function validateRequiredEnv(): void {
  const required = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
    "STRIPE_SECRET_KEY",
    "STRIPE_WEBHOOK_SECRET",
    "STRIPE_LTD_PRICE_ID",
    "RESEND_API_KEY",
    "OPENAI_API_KEY",
    "GOOGLE_CLIENT_ID",
    "GOOGLE_CLIENT_SECRET",
    "NEXT_PUBLIC_APP_URL",
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error("❌ Missing required environment variables:");
    missing.forEach((key) => console.error(`   - ${key}`));
    console.error(`\n📖 See ENV_SETUP_GUIDE.md for setup instructions`);
    throw new Error(`Missing ${missing.length} required environment variables`);
  }
}

