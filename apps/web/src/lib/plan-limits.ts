/**
 * Plan limits configuration
 * Defines what each plan tier can do
 */

export type PlanTier = "free" | "ltd";

export interface PlanLimits {
  maxLeadsPerMonth: number;
  maxEmailsPerDay: number;
  maxSequences: number;
  maxIntegrations: number;
  canExportData: boolean;
  canBulkImport: boolean;
  priority_support: boolean;
}

export const PLAN_LIMITS: Record<PlanTier, PlanLimits> = {
  free: {
    maxLeadsPerMonth: 100,
    maxEmailsPerDay: 5,
    maxSequences: 1,
    maxIntegrations: 1, // Can only connect one OAuth provider
    canExportData: false,
    canBulkImport: false,
    priority_support: false,
  },
  ltd: {
    maxLeadsPerMonth: 500,
    maxEmailsPerDay: 50,
    maxSequences: 10,
    maxIntegrations: 3, // Can connect all (Rentman, Gmail, Outlook)
    canExportData: true,
    canBulkImport: true,
    priority_support: true,
  },
};

/**
 * Check if user has reached a limit
 */
export function hasReachedLimit(
  plan: PlanTier,
  limitType: keyof PlanLimits,
  currentUsage: number
): boolean {
  const limit = PLAN_LIMITS[plan][limitType];
  if (typeof limit !== "number") return false;
  return currentUsage >= limit;
}

/**
 * Get upgrade CTA message
 */
export function getUpgradeMessage(limitType: string, plan: PlanTier): string {
  const freeLimits = PLAN_LIMITS.free;
  const ltdLimits = PLAN_LIMITS.ltd;

  const messages: Record<string, Record<PlanTier, string>> = {
    maxEmailsPerDay: {
      free: `You've hit your daily limit of ${freeLimits.maxEmailsPerDay} emails. Upgrade to LTD for ${ltdLimits.maxEmailsPerDay} emails/day.`,
      ltd: "Unexpected error: you've hit LTD limits. Contact support.",
    },
    maxLeadsPerMonth: {
      free: `You've hit your monthly limit of ${freeLimits.maxLeadsPerMonth} leads. Upgrade to LTD for ${ltdLimits.maxLeadsPerMonth} leads/month.`,
      ltd: "Unexpected error: you've hit LTD limits. Contact support.",
    },
    maxSequences: {
      free: `You've created ${freeLimits.maxSequences} sequence (free limit). Upgrade to LTD for ${ltdLimits.maxSequences} sequences.`,
      ltd: "Unexpected error: you've hit LTD limits. Contact support.",
    },
    maxIntegrations: {
      free: `You can connect only 1 integration on free plan. Upgrade to LTD to connect all integrations.`,
      ltd: "Unexpected error: you've hit LTD limits. Contact support.",
    },
  };

  return messages[limitType]?.[plan] || "Upgrade to unlock more features.";
}

/**
 * Format plan name for display
 */
export function formatPlanName(plan: PlanTier): string {
  return plan === "free" ? "Free Trial" : "Lifetime Deal";
}

/**
 * Get plan color for UI
 */
export function getPlanColor(plan: PlanTier): string {
  return plan === "free" ? "blue" : "green";
}

