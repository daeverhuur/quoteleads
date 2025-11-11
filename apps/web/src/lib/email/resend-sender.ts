import { Resend } from "resend";

interface EmailParams {
  to: string;
  subject: string;
  body: string;
  from?: string;
  replyTo?: string;
  scheduledAt?: Date;
}

interface EmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Sends an email using Resend
 * DECISION: Use Resend for transactional emails + webhook tracking
 * - Built-in open/click/reply tracking
 * - High deliverability
 * - Developer-friendly
 */
export async function sendEmail(
  params: EmailParams,
  resendClient: Resend
): Promise<EmailResult> {
  try {
    const response = await resendClient.emails.send({
      from: params.from || "noreply@quoteleads.io",
      to: params.to,
      subject: params.subject,
      html: formatEmailBody(params.body),
      replyTo: params.replyTo,
      // scheduledAt is not supported yet in Resend, we'll handle scheduling separately
    });

    if (response.error) {
      return {
        success: false,
        error: response.error.message,
      };
    }

    return {
      success: true,
      messageId: response.data?.id,
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Format plain text email body to HTML
 */
function formatEmailBody(text: string): string {
  // Convert line breaks to <br> tags
  const html = text
    .split("\n")
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join("");

  return `
    <html>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333;">
        ${html}
        <hr style="border: none; border-top: 1px solid #eee; margin-top: 30px; margin-bottom: 20px;">
        <p style="font-size: 12px; color: #999;">
          This email was sent using QuoteLeads. <a href="https://quoteleads.io" style="color: #009de0; text-decoration: none;">Learn more</a>
        </p>
      </body>
    </html>
  `;
}

/**
 * Escape HTML special characters
 */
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

/**
 * Validates email address format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

