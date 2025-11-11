import { OpenAI } from "openai";
import { generateStylePrompt } from "./email-style-learning";

interface EmailStyleAnalysis {
  tone: string;
  length: string;
  emoji_usage: number;
  greeting_style: string;
  closing_style: string;
  signature: string;
  key_phrases: string[];
  confidence: number;
}

interface Lead {
  company_name: string;
  contact_name?: string;
  email: string;
  industry?: string;
  location?: string;
}

interface GeneratedDraft {
  subject: string;
  body: string;
  confidence: number;
  preview: string;
}

/**
 * Generates an AI email draft in the user's learned style
 * This is the core of the "AI Prepares" feature
 */
export async function generateEmailDraft(
  lead: Lead,
  emailStyle: EmailStyleAnalysis | null,
  openaiClient: OpenAI,
  sequenceType: "cold" | "followup" | "nurture" = "cold"
): Promise<GeneratedDraft> {
  const styleInstructions = emailStyle
    ? generateStylePrompt(emailStyle, lead)
    : `Write a professional cold outreach email to ${lead.contact_name || "a contact"} at ${lead.company_name}.
    
    The email should:
    1. Grab attention with a relevant insight or pain point
    2. Briefly explain what you offer
    3. Include a clear call-to-action
    4. Sound natural and personable, not salesy
    
    Start with a subject line prefixed with "Subject: " then the email body.`;

  try {
    const response = await openaiClient.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: styleInstructions,
        },
        {
          role: "user",
          content: `Generate a ${sequenceType} email for this lead:
Company: ${lead.company_name}
Contact: ${lead.contact_name || "Unknown"}
Industry: ${lead.industry || "Unknown"}
Location: ${lead.location || "Unknown"}

Important: Start the response with "Subject: " followed by the subject line, then the email body on the next line.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    // Parse subject and body
    const lines = content.split("\n");
    let subject = "";
    let body = "";

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("Subject: ")) {
        subject = lines[i].substring(9).trim();
      } else if (i === 0 || i === 1) {
        // Check if this line is before body content
        continue;
      } else {
        body = lines.slice(i).join("\n").trim();
        break;
      }
    }

    // Fallback parsing if Subject: prefix not found
    if (!subject && body) {
      const parts = body.split("\n\n");
      subject = parts[0].substring(0, 80); // Use first line as subject if needed
      body = parts.slice(1).join("\n\n");
    }

    // Calculate confidence based on email style learning
    const confidence = emailStyle
      ? Math.min(emailStyle.confidence, 95)
      : 60;

    // Create preview (first 150 characters)
    const preview = body.substring(0, 150).trim() + (body.length > 150 ? "..." : "");

    return {
      subject,
      body,
      confidence,
      preview,
    };
  } catch (error) {
    console.error("Error generating email draft:", error);
    throw new Error("Failed to generate email draft");
  }
}

/**
 * Generates multiple draft variations for A/B testing (future feature)
 */
export async function generateEmailDraftVariations(
  lead: Lead,
  emailStyle: EmailStyleAnalysis | null,
  openaiClient: OpenAI,
  count: number = 3
): Promise<GeneratedDraft[]> {
  const drafts: GeneratedDraft[] = [];

  for (let i = 0; i < count; i++) {
    try {
      const draft = await generateEmailDraft(
        lead,
        emailStyle,
        openaiClient,
        "cold"
      );
      drafts.push(draft);

      // Add small delay between requests to avoid rate limiting
      if (i < count - 1) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    } catch (error) {
      console.error(`Failed to generate variation ${i + 1}:`, error);
    }
  }

  return drafts;
}

/**
 * Validates generated draft quality
 */
export function validateDraft(draft: GeneratedDraft): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (!draft.subject || draft.subject.trim().length === 0) {
    issues.push("Subject line is empty");
  } else if (draft.subject.length > 100) {
    issues.push("Subject line is too long (max 100 characters)");
  }

  if (!draft.body || draft.body.trim().length < 50) {
    issues.push("Email body is too short");
  } else if (draft.body.length > 2000) {
    issues.push("Email body is too long");
  }

  // Check for common spam indicators
  if (draft.body.toUpperCase() === draft.body) {
    issues.push("Email is in all caps (looks spammy)");
  }

  if ((draft.body.match(/!/g) || []).length > 3) {
    issues.push("Too many exclamation marks");
  }

  // Check confidence
  if (draft.confidence < 50) {
    issues.push(
      "Low confidence score - consider reviewing email style profile"
    );
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}

