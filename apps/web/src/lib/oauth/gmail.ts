import { getEnv } from "@/lib/env";

const env = getEnv();

export const GMAIL_OAUTH_CONFIG = {
  clientId: env.GOOGLE_CLIENT_ID,
  clientSecret: env.GOOGLE_CLIENT_SECRET,
  redirectUri: `${env.NEXT_PUBLIC_APP_URL}/api/email/callback/gmail`,
  scopes: [
    "https://www.googleapis.com/auth/gmail.readonly",
    "https://mail.google.com/",
  ],
};

export function getGmailAuthUrl(): string {
  const params = new URLSearchParams({
    client_id: GMAIL_OAUTH_CONFIG.clientId || "",
    redirect_uri: GMAIL_OAUTH_CONFIG.redirectUri,
    response_type: "code",
    scope: GMAIL_OAUTH_CONFIG.scopes.join(" "),
    access_type: "offline",
    prompt: "consent",
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export async function exchangeGmailCode(code: string) {
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: GMAIL_OAUTH_CONFIG.clientId || "",
      client_secret: GMAIL_OAUTH_CONFIG.clientSecret || "",
      code,
      grant_type: "authorization_code",
      redirect_uri: GMAIL_OAUTH_CONFIG.redirectUri,
    }).toString(),
  });

  if (!tokenResponse.ok) {
    throw new Error("Failed to exchange Gmail code");
  }

  return tokenResponse.json();
}

export async function fetchGmailMessages(accessToken: string) {
  // Fetch up to 10 recent emails
  const messagesResponse = await fetch(
    "https://www.googleapis.com/gmail/v1/users/me/messages?maxResults=10",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!messagesResponse.ok) {
    throw new Error("Failed to fetch Gmail messages");
  }

  const messagesData = await messagesResponse.json();
  const messageIds = messagesData.messages?.map((m: any) => m.id) || [];

  // Fetch full content of each message
  const emails: string[] = [];
  for (const messageId of messageIds) {
    try {
      const messageResponse = await fetch(
        `https://www.googleapis.com/gmail/v1/users/me/messages/${messageId}?format=full`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (messageResponse.ok) {
        const messageData = await messageResponse.json();
        const payload = messageData.payload;

        // Extract email body
        let body = "";
        if (payload.parts) {
          const textPart = payload.parts.find((p: any) => p.mimeType === "text/plain");
          if (textPart && textPart.body.data) {
            body = Buffer.from(textPart.body.data, "base64").toString("utf-8");
          }
        } else if (payload.body?.data) {
          body = Buffer.from(payload.body.data, "base64").toString("utf-8");
        }

        if (body.trim().length > 0) {
          emails.push(body);
        }
      }
    } catch (error) {
      console.error("Error fetching message:", error);
    }
  }

  return emails;
}

export async function refreshGmailToken(refreshToken: string) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: GMAIL_OAUTH_CONFIG.clientId || "",
      client_secret: GMAIL_OAUTH_CONFIG.clientSecret || "",
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }).toString(),
  });

  if (!response.ok) {
    throw new Error("Failed to refresh Gmail token");
  }

  return response.json();
}

