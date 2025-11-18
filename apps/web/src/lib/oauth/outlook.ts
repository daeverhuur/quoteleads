import { getEnv } from "@/lib/env";

const env = getEnv();

export const OUTLOOK_OAUTH_CONFIG = {
  clientId: env.MICROSOFT_CLIENT_ID,
  clientSecret: env.MICROSOFT_CLIENT_SECRET,
  redirectUri: `${env.NEXT_PUBLIC_APP_URL}/api/email/callback/outlook`,
  scopes: ["Mail.Read", "offline_access"],
};

export function getOutlookAuthUrl(): string {
  const params = new URLSearchParams({
    client_id: OUTLOOK_OAUTH_CONFIG.clientId || "",
    redirect_uri: OUTLOOK_OAUTH_CONFIG.redirectUri,
    response_type: "code",
    scope: OUTLOOK_OAUTH_CONFIG.scopes.join(" "),
    response_mode: "query",
    prompt: "login",
  });

  return `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?${params.toString()}`;
}

export async function exchangeOutlookCode(code: string) {
  const tokenResponse = await fetch("https://login.microsoftonline.com/common/oauth2/v2.0/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: OUTLOOK_OAUTH_CONFIG.clientId || "",
      client_secret: OUTLOOK_OAUTH_CONFIG.clientSecret || "",
      code,
      grant_type: "authorization_code",
      redirect_uri: OUTLOOK_OAUTH_CONFIG.redirectUri,
    }).toString(),
  });

  if (!tokenResponse.ok) {
    throw new Error("Failed to exchange Outlook code");
  }

  return tokenResponse.json();
}

export async function fetchOutlookMessages(accessToken: string) {
  const messagesResponse = await fetch(
    "https://graph.microsoft.com/v1.0/me/mailFolders/inbox/messages?$top=10&$select=id,from,subject,bodyPreview,body",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!messagesResponse.ok) {
    throw new Error("Failed to fetch Outlook messages");
  }

  const messagesData = await messagesResponse.json();
  const emails: string[] = [];

  for (const message of messagesData.value || []) {
    const body = message.body?.content || message.bodyPreview || "";
    if (body.trim().length > 0) {
      emails.push(body);
    }
  }

  return emails;
}

export async function refreshOutlookToken(refreshToken: string) {
  const response = await fetch("https://login.microsoftonline.com/common/oauth2/v2.0/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: OUTLOOK_OAUTH_CONFIG.clientId || "",
      client_secret: OUTLOOK_OAUTH_CONFIG.clientSecret || "",
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }).toString(),
  });

  if (!response.ok) {
    throw new Error("Failed to refresh Outlook token");
  }

  return response.json();
}

