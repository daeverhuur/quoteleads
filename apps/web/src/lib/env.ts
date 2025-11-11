import { z } from "zod";

const envSchema = z.object({
  // Supabase
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),

  // Stripe
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().min(1),
  STRIPE_SECRET_KEY: z.string().min(1),
  STRIPE_WEBHOOK_SECRET: z.string().min(1),
  STRIPE_LTD_PRICE_ID: z.string().min(1),

  // Resend
  RESEND_API_KEY: z.string().min(1),

  // OpenAI
  OPENAI_API_KEY: z.string().min(1),

  // OAuth
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  MICROSOFT_CLIENT_ID: z.string().min(1),
  MICROSOFT_CLIENT_SECRET: z.string().min(1),
  RENTMAN_CLIENT_ID: z.string().min(1),
  RENTMAN_CLIENT_SECRET: z.string().min(1),

  // Optional
  LEAD_ENRICHMENT_API_KEY: z.string().optional(),
  LEAD_ENRICHMENT_API_URL: z.string().url().optional(),
  RENTMAN_API_URL: z.string().url().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url(),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(): Env {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error("Missing or invalid environment variables:");
    result.error.errors.forEach((error) => {
      console.error(`  - ${error.path.join(".")}: ${error.message}`);
    });
    throw new Error("Invalid environment variables");
  }

  return result.data;
}

export const env = validateEnv();

