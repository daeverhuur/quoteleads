import { describe, it, expect } from "vitest";
import { PLAN_LIMITS, hasReachedLimit, getUpgradeMessage, formatPlanName, getPlanColor } from "./plan-limits";

describe("Plan Limits", () => {
  describe("PLAN_LIMITS configuration", () => {
    it("should have free and ltd tiers", () => {
      expect(PLAN_LIMITS).toHaveProperty("free");
      expect(PLAN_LIMITS).toHaveProperty("ltd");
    });

    it("free tier should have correct limits", () => {
      const free = PLAN_LIMITS.free;
      expect(free.maxEmailsPerDay).toBe(5);
      expect(free.maxLeadsPerMonth).toBe(100);
      expect(free.maxSequences).toBe(1);
      expect(free.maxIntegrations).toBe(1);
      expect(free.canExportData).toBe(false);
      expect(free.canBulkImport).toBe(false);
      expect(free.priority_support).toBe(false);
    });

    it("ltd tier should have higher limits", () => {
      const ltd = PLAN_LIMITS.ltd;
      expect(ltd.maxEmailsPerDay).toBe(50);
      expect(ltd.maxLeadsPerMonth).toBe(500);
      expect(ltd.maxSequences).toBe(10);
      expect(ltd.maxIntegrations).toBe(3);
      expect(ltd.canExportData).toBe(true);
      expect(ltd.canBulkImport).toBe(true);
      expect(ltd.priority_support).toBe(true);
    });
  });

  describe("hasReachedLimit", () => {
    it("should return false when usage is below limit", () => {
      const result = hasReachedLimit("free", "maxEmailsPerDay", 3);
      expect(result).toBe(false);
    });

    it("should return true when usage equals limit", () => {
      const result = hasReachedLimit("free", "maxEmailsPerDay", 5);
      expect(result).toBe(true);
    });

    it("should return true when usage exceeds limit", () => {
      const result = hasReachedLimit("free", "maxEmailsPerDay", 10);
      expect(result).toBe(true);
    });

    it("should handle different limit types for free tier", () => {
      expect(hasReachedLimit("free", "maxLeadsPerMonth", 100)).toBe(true);
      expect(hasReachedLimit("free", "maxSequences", 1)).toBe(true);
      expect(hasReachedLimit("free", "maxIntegrations", 1)).toBe(true);
    });

    it("should handle different limit types for ltd tier", () => {
      expect(hasReachedLimit("ltd", "maxEmailsPerDay", 50)).toBe(true);
      expect(hasReachedLimit("ltd", "maxLeadsPerMonth", 500)).toBe(true);
      expect(hasReachedLimit("ltd", "maxSequences", 10)).toBe(true);
    });
  });

  describe("getUpgradeMessage", () => {
    it("should return appropriate message for free tier email limit", () => {
      const message = getUpgradeMessage("maxEmailsPerDay", "free");
      expect(message).toContain("5 emails");
      expect(message).toContain("50 emails");
    });

    it("should return appropriate message for free tier leads limit", () => {
      const message = getUpgradeMessage("maxLeadsPerMonth", "free");
      expect(message).toContain("100 leads");
      expect(message).toContain("500 leads");
    });

    it("should return error message for ltd tier", () => {
      const message = getUpgradeMessage("maxEmailsPerDay", "ltd");
      expect(message).toContain("Unexpected error");
    });

    it("should return default message for unknown limit type", () => {
      const message = getUpgradeMessage("unknownLimit", "free");
      expect(message).toBe("Upgrade to unlock more features.");
    });
  });

  describe("formatPlanName", () => {
    it("should format free plan name", () => {
      expect(formatPlanName("free")).toBe("Free Trial");
    });

    it("should format ltd plan name", () => {
      expect(formatPlanName("ltd")).toBe("Lifetime Deal");
    });
  });

  describe("getPlanColor", () => {
    it("should return blue for free tier", () => {
      expect(getPlanColor("free")).toBe("blue");
    });

    it("should return green for ltd tier", () => {
      expect(getPlanColor("ltd")).toBe("green");
    });
  });
});

