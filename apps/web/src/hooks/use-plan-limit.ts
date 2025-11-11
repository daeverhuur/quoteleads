import { useState, useCallback } from "react";

interface LimitCheckResult {
  hasReached: boolean;
  currentUsage: number;
  limit: number;
  plan: "free" | "ltd";
  message: string | null;
}

export function usePlanLimit() {
  const [limitResult, setLimitResult] = useState<LimitCheckResult | null>(null);
  const [loading, setLoading] = useState(false);

  const checkLimit = useCallback(
    async (limitType: string): Promise<LimitCheckResult | null> => {
      setLoading(true);
      try {
        const response = await fetch("/api/plan/check-limit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ limitType }),
        });

        if (!response.ok) {
          throw new Error("Failed to check limit");
        }

        const result = await response.json();
        setLimitResult(result);
        return result;
      } catch (error) {
        console.error("Error checking limit:", error);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    limitResult,
    loading,
    checkLimit,
  };
}

