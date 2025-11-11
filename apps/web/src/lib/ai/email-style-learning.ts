import { OpenAI } from "openai";

interface EmailStyleAnalysis {
  tone: "formal" | "casual" | "friendly" | "professional";
  length: "brief" | "medium" | "detailed";
  emoji_usage: number; // 0-100
  greeting_style: string;
  closing_style: string;
  signature: string;
  key_phrases: string[];
  confidence: number; // 0-100
}

/**
 * Analyzes user's sent emails to learn their writing style
 * This enables AI to draft emails that sound like the user, not a bot
 */
export async function analyzeEmailStyle(
  emails: string[],
  openaiClient: OpenAI
): Promise<EmailStyleAnalysis> {
  if (!emails || emails.length === 0) {
    throw new Error("At least one email sample is required");
  }

  try {
    const emailsText = emails.join("\n\n---\n\n");

    const response = await openaiClient.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: `You are an expert email analyst. Analyze the provided email samples and extract the writer's style characteristics. Return a JSON object with:
- tone: "formal", "casual", "friendly", or "professional"
- length: "brief", "medium", or "detailed"
- emoji_usage: 0-100 (how often they use emojis)
- greeting_style: typical opening (e.g., "Hi [name],")
- closing_style: typical closing (e.g., "Best regards,")
- signature: their typical signature
- key_phrases: array of 3-5 phrases they commonly use
- confidence: 0-100 (how confident we are in this analysis)

Only return valid JSON, no other text.`,
        },
        {
          role: "user",
          content: `Analyze these email samples and extract the writing style:\n\n${emailsText}`,
        },
      ],
      temperature: 0.3,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    // Parse the JSON response
    const analysis = JSON.parse(content) as EmailStyleAnalysis;

    // Validate response
    if (!analysis.tone || !analysis.length || analysis.confidence === undefined) {
      throw new Error("Invalid analysis response structure");
    }

    // Set confidence based on number of samples
    if (emails.length < 5) {
      analysis.confidence = Math.min(analysis.confidence, 60);
    } else if (emails.length >= 10) {
      analysis.confidence = Math.min(100, analysis.confidence + 20);
    }

    return analysis;
  } catch (error) {
    console.error("Error analyzing email style:", error);
    throw new Error("Failed to analyze email style");
  }
}

/**
 * Generates a prompt for AI to use when drafting emails in the user's style
 */
export function generateStylePrompt(
  style: EmailStyleAnalysis,
  leadInfo: { company_name: string; contact_name?: string }
): string {
  return `You are an email ghostwriter. Write an email in the style of the following profile:
- Tone: ${style.tone}
- Length: ${style.length} (${style.length === "brief" ? "2-3 sentences" : style.length === "medium" ? "3-5 sentences" : "5+ sentences"})
- Greeting: "${style.greeting_style}"
- Closing: "${style.closing_style}"
- Signature: "${style.signature}"
- Common phrases to incorporate: ${style.key_phrases.join(", ")}
- Emoji usage: ${style.emoji_usage > 30 ? "Use emojis occasionally" : style.emoji_usage > 10 ? "Minimal emoji use" : "No emojis"}

Write a cold outreach email to ${style.greeting_style.includes("Dear") ? "formally introduce" : "introduce"} your service to ${lead.contact_name || "a contact"} at ${lead.company_name}.

The email should:
1. Grab attention with a relevant insight or pain point
2. Briefly explain what you offer
3. Include a clear call-to-action
4. Sound natural and personable, not salesy

Start with a subject line prefixed with "Subject: " then the email body.`;
}

/**
 * Extracts emails from various file formats
 */
export async function extractEmailsFromFiles(
  files: File[]
): Promise<string[]> {
  const emails: string[] = [];

  for (const file of files) {
    const text = await file.text();

    // Basic extraction - in production would parse .eml files properly
    // For now, just take the file content as-is
    if (text.trim().length > 0) {
      emails.push(text);
    }
  }

  return emails;
}

/**
 * Validates email quality for style learning
 */
export function validateEmailQuality(email: string): {
  valid: boolean;
  reason?: string;
} {
  const minLength = 50; // At least 50 characters
  const hasContent = email.trim().length >= minLength;

  if (!hasContent) {
    return {
      valid: false,
      reason: "Email is too short (minimum 50 characters)",
    };
  }

  return { valid: true };
}

