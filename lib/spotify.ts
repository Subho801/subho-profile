
const REDIS_URL = process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN;

const TOKEN_KEY = "subho-profile:spotify:refresh-token";

function getRedisConfig() {
  if (!REDIS_URL || !REDIS_TOKEN) {
    throw new Error("Upstash Redis environment variables are missing.");
  }

  return { url: REDIS_URL.replace(/\/$/, ""), token: REDIS_TOKEN };
}

async function redisCommand(command: string[]) {
  const { url, token } = getRedisConfig();

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Redis request failed: ${response.status}`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error);
  }

  return data.result;
}

export async function saveSpotifyRefreshToken(token: string) {
  await redisCommand(["SET", TOKEN_KEY, token]);
}

export async function getSpotifyRefreshToken(): Promise<string | null> {
  const result = await redisCommand(["GET", TOKEN_KEY]);
  return typeof result === "string" ? result : null;
}

type SpotifyTokenResponse = {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  error?: string;
};

export async function getSpotifyAccessToken(): Promise<string> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Spotify client credentials are missing.");
  }

  const refreshToken = await getSpotifyRefreshToken();

  if (!refreshToken) {
    throw new Error("Spotify is not connected. Visit /api/spotify/login");
  }

  const credentials = Buffer.from(
    `${clientId}:${clientSecret}`
  ).toString("base64");

  const response = await fetch(
    "https://accounts.spotify.com/api/token",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
    }
  );

  const data: SpotifyTokenResponse = await response.json();

  if (!response.ok || !data.access_token) {
    throw new Error(
      `Spotify token refresh failed: ${data.error || response.status}`
    );
  }

  // Spotify may issue a replacement refresh token.
  if (data.refresh_token) {
    await saveSpotifyRefreshToken(data.refresh_token);
  }

  return data.access_token;
}
