import { getDb } from "./mongodb";

const SETTINGS_COLLECTION = "settings";
const TRAKT_AUTH_DOC_ID = "trakt_auth";
const TRAKT_AUTH_BASE = "https://auth.trakt.tv";
const REFRESH_SKEW_MS = 5 * 60 * 1000; // Refresh 5 minutes before expiry

interface StoredTraktAuthDoc {
  _id: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // epoch ms
  scope?: string;
  createdAt?: number;
  updatedAt: Date;
}

export interface TraktTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  scope: string;
  created_at: number;
}

export interface TraktAuthStatus {
  connected: boolean;
  hasClientId: boolean;
  hasClientSecret: boolean;
  expiresAt: string | null;
  source: "mongodb" | "env" | "none";
}

export function getTraktClientId(): string {
  return (
    process.env.TRAKT_CLIENT_ID ||
    process.env.NEXT_PUBLIC_TRAKT_CLIENT_ID ||
    ""
  ).trim();
}

export function getTraktClientSecret(): string {
  return (process.env.TRAKT_CLIENT_SECRET || "").trim();
}

async function readStoredAuth(): Promise<StoredTraktAuthDoc | null> {
  try {
    const db = await getDb();
    return await db
      .collection<StoredTraktAuthDoc>(SETTINGS_COLLECTION)
      .findOne({ _id: TRAKT_AUTH_DOC_ID });
  } catch (err) {
    console.error("[trakt-auth] Failed to read token from MongoDB:", err);
    return null;
  }
}

export async function saveTraktTokens(tokens: TraktTokenResponse): Promise<StoredTraktAuthDoc> {
  const createdAtMs = (tokens.created_at || Math.floor(Date.now() / 1000)) * 1000;
  const expiresAt = createdAtMs + (tokens.expires_in || 86400) * 1000;
  const now = new Date();

  const doc: StoredTraktAuthDoc = {
    _id: TRAKT_AUTH_DOC_ID,
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
    expiresAt,
    scope: tokens.scope,
    createdAt: createdAtMs,
    updatedAt: now,
  };

  const db = await getDb();
  await db
    .collection<StoredTraktAuthDoc>(SETTINGS_COLLECTION)
    .updateOne({ _id: TRAKT_AUTH_DOC_ID }, { $set: doc }, { upsert: true });

  return doc;
}

export async function clearTraktTokens(): Promise<void> {
  const db = await getDb();
  await db
    .collection<StoredTraktAuthDoc>(SETTINGS_COLLECTION)
    .deleteOne({ _id: TRAKT_AUTH_DOC_ID });
}

export async function refreshTraktAccessToken(refreshToken: string): Promise<string | null> {
  const clientId = getTraktClientId();
  const clientSecret = getTraktClientSecret();
  if (!clientId || !clientSecret || !refreshToken) return null;

  try {
    const res = await fetch(`${TRAKT_AUTH_BASE}/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "refresh_token",
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("[trakt-auth] Token refresh failed:", res.status);
      return null;
    }

    const tokens = (await res.json()) as TraktTokenResponse;
    if (!tokens.access_token || !tokens.refresh_token) return null;

    await saveTraktTokens(tokens);
    return tokens.access_token;
  } catch (err) {
    console.error("[trakt-auth] Error refreshing token:", err);
    return null;
  }
}

export async function getValidTraktAccessToken(forceRefresh = false): Promise<string | null> {
  const stored = await readStoredAuth();

  if (stored?.accessToken) {
    const needsRefresh = forceRefresh || Date.now() >= stored.expiresAt - REFRESH_SKEW_MS;
    if (!needsRefresh) {
      return stored.accessToken;
    }
    if (stored.refreshToken) {
      const refreshed = await refreshTraktAccessToken(stored.refreshToken);
      if (refreshed) return refreshed;
    }
    return Date.now() < stored.expiresAt ? stored.accessToken : null;
  }

  // Optional static env token fallback
  const envAccess = (process.env.TRAKT_ACCESS_TOKEN || "").trim();
  const envRefresh = (process.env.TRAKT_REFRESH_TOKEN || "").trim();
  if (forceRefresh && envRefresh) {
    const refreshed = await refreshTraktAccessToken(envRefresh);
    if (refreshed) return refreshed;
  }
  if (envAccess) return envAccess;
  if (envRefresh) return await refreshTraktAccessToken(envRefresh);

  return null;
}

export async function getTraktAuthStatus(): Promise<TraktAuthStatus> {
  const hasClientId = Boolean(getTraktClientId());
  const hasClientSecret = Boolean(getTraktClientSecret());
  const stored = await readStoredAuth();

  if (stored?.accessToken) {
    return {
      connected: true,
      hasClientId,
      hasClientSecret,
      expiresAt: new Date(stored.expiresAt).toISOString(),
      source: "mongodb",
    };
  }

  if (process.env.TRAKT_ACCESS_TOKEN || process.env.TRAKT_REFRESH_TOKEN) {
    return {
      connected: true,
      hasClientId,
      hasClientSecret,
      expiresAt: null,
      source: "env",
    };
  }

  return {
    connected: false,
    hasClientId,
    hasClientSecret,
    expiresAt: null,
    source: "none",
  };
}

export async function startTraktDeviceFlow() {
  const clientId = getTraktClientId();
  if (!clientId) {
    throw new Error("TRAKT_CLIENT_ID is not configured.");
  }

  const res = await fetch(`${TRAKT_AUTH_BASE}/oauth/device/code`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: clientId }),
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Trakt device code request failed (${res.status}): ${text}`);
  }

  return res.json() as Promise<{
    device_code: string;
    user_code: string;
    verification_url: string;
    expires_in: number;
    interval: number;
  }>;
}

export async function pollTraktDeviceFlow(deviceCode: string): Promise<{
  status: "authorized" | "pending" | "slow_down" | "expired" | "denied" | "error";
  expiresAt?: string;
  message?: string;
}> {
  const clientId = getTraktClientId();
  const clientSecret = getTraktClientSecret();
  if (!clientId || !clientSecret) {
    return {
      status: "error",
      message: "TRAKT_CLIENT_ID and TRAKT_CLIENT_SECRET must be set in env.",
    };
  }

  const res = await fetch(`${TRAKT_AUTH_BASE}/oauth/device/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code: deviceCode,
      client_id: clientId,
      client_secret: clientSecret,
    }),
    cache: "no-store",
  });

  if (res.status === 200) {
    const tokens = (await res.json()) as TraktTokenResponse;
    const saved = await saveTraktTokens(tokens);
    return {
      status: "authorized",
      expiresAt: new Date(saved.expiresAt).toISOString(),
    };
  }
  if (res.status === 400) return { status: "pending" };
  if (res.status === 429) return { status: "slow_down" };
  if (res.status === 410) return { status: "expired" };
  if (res.status === 418) return { status: "denied" };

  return { status: "error", message: `Trakt returned HTTP ${res.status}` };
}
