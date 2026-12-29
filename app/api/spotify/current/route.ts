
import { NextResponse } from "next/server";
import { getSpotifyAccessToken } from "@/lib/spotify";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const accessToken = await getSpotifyAccessToken();

    const response = await fetch(
      "https://api.spotify.com/v1/me/player/currently-playing?additional_types=episode",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }
    );

    if (response.status === 204) {
      return NextResponse.json(
        {
          connected: true,
          nowPlaying: false,
          message: "Nothing is currently playing.",
        },
        {
          headers: { "Cache-Control": "no-store, max-age=0" },
        }
      );
    }

    if (!response.ok) {
      const errorBody = await response.text();

      console.error("Spotify playback API error:", {
        status: response.status,
        body: errorBody,
      });

      return NextResponse.json(
        {
          connected: true,
          error: "Spotify playback request failed.",
          status: response.status,
        },
        {
          status: response.status,
          headers: { "Cache-Control": "no-store, max-age=0" },
        }
      );
    }

    const data = await response.json();
    const item = data?.item;

    if (!item) {
      return NextResponse.json({
        connected: true,
        nowPlaying: false,
      });
    }

    const artists = item.artists || [];
    const albumImages = item.album?.images || [];

    return NextResponse.json(
      {
        connected: true,
        nowPlaying: data.is_playing === true,
        name: item.name || "Unknown track",
        artist: artists.map((artist: { name: string }) => artist.name).join(", "),
        album: item.album?.name || "",
        image:
          albumImages.find((image: { width?: number }) => image.width >= 300)?.url ||
          albumImages[0]?.url ||
          "",
        url: item.external_urls?.spotify || "",
        spotifyId: item.id || "",
        progressMs: data.progress_ms ?? null,
        durationMs: item.duration_ms ?? null,
        timestamp: data.timestamp ?? null,
        device: null,
      },
      {
        headers: { "Cache-Control": "no-store, max-age=0" },
      }
    );
  } catch (error) {
    console.error("Spotify current playback error:", error);

    return NextResponse.json(
      {
        connected: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown Spotify error",
      },
      { status: 502 }
    );
  }
}
