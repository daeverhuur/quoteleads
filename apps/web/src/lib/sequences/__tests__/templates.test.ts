import { describe, it, expect } from "vitest";
import {
  SEQUENCE_TEMPLATES,
  getTemplate,
  substituteVariables,
  validateSequenceSteps,
} from "../templates";

describe("Sequence Templates", () => {
  it("should have three predefined templates", () => {
    const templates = Object.values(SEQUENCE_TEMPLATES);
    expect(templates.length).toBe(3);
  });

  it("should retrieve a template by type", () => {
    const template = getTemplate("cold");
    expect(template).toBeDefined();
    expect(template?.template_type).toBe("cold");
    expect(template?.steps.length).toBeGreaterThan(0);
  });

  it("should return null for invalid template type", () => {
    const template = getTemplate("invalid");
    expect(template).toBeNull();
  });

  describe("Variable Substitution", () => {
    it("should replace single variable", () => {
      const text = "Hello {contact_name}, welcome to {company_name}";
      const result = substituteVariables(text, {
        contact_name: "John",
        company_name: "Acme Corp",
      });
      expect(result).toBe("Hello John, welcome to Acme Corp");
    });

    it("should handle multiple occurrences of same variable", () => {
      const text = "{name} and {name} are friends";
      const result = substituteVariables(text, { name: "Alice" });
      expect(result).toBe("Alice and Alice are friends");
    });

    it("should ignore undefined variables", () => {
      const text = "Hello {contact_name}, welcome to {company_name}";
      const result = substituteVariables(text, {
        contact_name: "John",
      });
      expect(result).toBe("Hello John, welcome to {company_name}");
    });
  });

  describe("Step Validation", () => {
    it("should validate valid steps", () => {
      const steps = [
        {
          step_number: 1,
          subject: "Hello",
          body: "This is a test email",
        },
      ];
      const result = validateSequenceSteps(steps);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it("should reject empty steps array", () => {
      const result = validateSequenceSteps([]);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain("At least one step is required");
    });

    it("should reject missing subject", () => {
      const steps = [
        {
          step_number: 1,
          subject: "",
          body: "This is a test email",
        },
      ];
      const result = validateSequenceSteps(steps);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it("should reject missing body", () => {
      const steps = [
        {
          step_number: 1,
          subject: "Hello",
          body: "",
        },
      ];
      const result = validateSequenceSteps(steps);
      expect(result.valid).toBe(false);
    });

    it("should reject negative delay", () => {
      const steps = [
        {
          step_number: 1,
          subject: "Hello",
          body: "Email",
          delay_hours: -1,
        },
      ];
      const result = validateSequenceSteps(steps);
      expect(result.valid).toBe(false);
    });
  });
});

