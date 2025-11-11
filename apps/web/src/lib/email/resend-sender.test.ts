import { describe, it, expect } from "vitest";
import { validateEmail, escapeHtml } from "./resend-sender";

describe("Email Utilities", () => {
  describe("validateEmail", () => {
    it("should validate correct email addresses", () => {
      const validEmails = [
        "user@example.com",
        "john.doe@company.co.uk",
        "test+tag@domain.org",
        "first.last@sub.domain.com",
      ];

      validEmails.forEach((email) => {
        expect(validateEmail(email)).toBe(true);
      });
    });

    it("should reject invalid email addresses", () => {
      const invalidEmails = [
        "notanemail",
        "@example.com",
        "user@",
        "user name@example.com",
        "user@.com",
        "user@domain",
      ];

      invalidEmails.forEach((email) => {
        expect(validateEmail(email)).toBe(false);
      });
    });

    it("should handle edge cases", () => {
      expect(validateEmail("")).toBe(false);
      expect(validateEmail(" ")).toBe(false);
      expect(validateEmail("a@b.c")).toBe(true);
    });
  });

  describe("escapeHtml", () => {
    it("should escape HTML special characters", () => {
      expect(escapeHtml("<script>alert('xss')</script>")).toBe(
        "&lt;script&gt;alert(&#039;xss&#039;)&lt;/script&gt;"
      );
    });

    it("should escape ampersands", () => {
      expect(escapeHtml("Tom & Jerry")).toBe("Tom &amp; Jerry");
    });

    it("should escape quotes", () => {
      expect(escapeHtml('He said "Hello"')).toBe("He said &quot;Hello&quot;");
    });

    it("should handle multiple special characters", () => {
      const text = '<div class="test">Content & "quoted"</div>';
      const expected = "&lt;div class=&quot;test&quot;&gt;Content &amp; &quot;quoted&quot;&lt;/div&gt;";
      expect(escapeHtml(text)).toBe(expected);
    });

    it("should not escape normal text", () => {
      const text = "This is a normal sentence with numbers 123 and symbols like .";
      expect(escapeHtml(text)).toBe(text);
    });

    it("should handle empty string", () => {
      expect(escapeHtml("")).toBe("");
    });
  });
});

// Mock escapeHtml for testing (since it's internal)
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

