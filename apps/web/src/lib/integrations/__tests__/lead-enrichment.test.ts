import { describe, it, expect } from "vitest";
import {
  generateMockLeads,
  validateCriteria,
} from "../lead-enrichment";

describe("Lead Enrichment", () => {
  describe("Mock Lead Generation", () => {
    it("should generate correct number of mock leads", () => {
      const leads = generateMockLeads(5);
      expect(leads).toHaveLength(5);
    });

    it("should generate leads with required fields", () => {
      const leads = generateMockLeads(1);
      const lead = leads[0];

      expect(lead.first_name).toBeDefined();
      expect(lead.last_name).toBeDefined();
      expect(lead.email).toBeDefined();
      expect(lead.company_name).toBeDefined();
      expect(lead.industry).toBeDefined();
      expect(lead.location).toBeDefined();
    });

    it("should generate valid email addresses", () => {
      const leads = generateMockLeads(10);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      leads.forEach((lead) => {
        expect(lead.email).toMatch(emailRegex);
      });
    });

    it("should set source to enrichment_api", () => {
      const leads = generateMockLeads(3);
      leads.forEach((lead) => {
        expect(lead.source).toBe("enrichment_api");
      });
    });
  });

  describe("Criteria Validation", () => {
    it("should validate complete criteria", async () => {
      const criteria = {
        industries: ["Event Rentals"],
        locations: ["New York"],
        company_sizes: ["10-50"],
      };

      const result = await validateCriteria(criteria);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it("should reject missing industries", async () => {
      const criteria = {
        locations: ["New York"],
      };

      const result = await validateCriteria(criteria);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it("should reject missing locations", async () => {
      const criteria = {
        industries: ["Event Rentals"],
      };

      const result = await validateCriteria(criteria);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it("should reject empty industries array", async () => {
      const criteria = {
        industries: [],
        locations: ["New York"],
      };

      const result = await validateCriteria(criteria);
      expect(result.valid).toBe(false);
    });
  });
});

