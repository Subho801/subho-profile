
import { NextRequest, NextResponse } from "next/server";
import { saveSpotifyRefreshToken } from "@/lib/spotify";

export const dynamic = "force-dynamic";

type SpotifyTokenResponse = {
  access_token?: string;
  refresh_token?: string;
  error?: string;
  error_description?: string;
};

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const returnedState = request.nextUrl.searchParams.get("state");
  const spotifyError = request.nextUrl.searchParams.get("error");

  const savedState = request.cookies.get(
    "spotify_oauth_state"
  )?.value;

  const redirectUri = process.env.SPOTIFY_REDIRECT_URI;
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  const destination = new URL("/", request.url);

  if (spotifyError) {
    destination.searchParams.set("spotify", "denied");
    return NextResponse.redirect(destination);
  }

  if (
    !code ||
    !returnedState ||
    !savedState ||
    returnedState !== savedState
  ) {
    destination.searchParams.set("spotify", "invalid_state");
    return NextResponse.redirect(destination);
  }

  if (!redirectUri || !clientId || !clientSecret) {
    destination.searchParams.set("spotify", "configuration_error");
    return NextResponse.redirect(destination);
  }

  try {
    const credentials = Buffer.from(
      `${clientId}:${clientSecret}`
    ).toString("base64");

    const tokenResponse = await fetch(
      "https://accounts.spotify.com/api/token",
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          grant_type: "authorization_code",
          code,
          redirect_uri: redirectUri,
        }),
        cache: "no-store",
      }
    );

    const tokenData: SpotifyTokenResponse =
      await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.refresh_token) {
      console.error("Spotify authorization exchange failed:", {
        status: tokenResponse.status,
        error: tokenData.error,
        description: tokenData.error_description,
      });

      destination.searchParams.set("spotify", "token_error");
      return NextResponse.redirect(destination);
    }

    await saveSpotifyRefreshToken(tokenData.refresh_token);

    destination.searchParams.set("spotify", "connected");

    const response = NextResponse.redirect(destination);

    response.cookies.delete("spotify_oauth_state");

    return response;
  } catch (error) {
    console.error("Spotify callback error:", error);

    destination.searchParams.set("spotify", "server_error");

    const response = NextResponse.redirect(destination);
    response.cookies.delete("spotify_oauth_state");

    return response;
  }
}
