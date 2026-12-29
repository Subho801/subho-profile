
import { NextResponse } from "next/server";
import { Vibrant } from "node-vibrant/node";
import { getSpotifyAccessToken } from "@/lib/spotify";

const username = "Subho_X";
const LISTENBRAINZ_API = "https://api.listenbrainz.org/1";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function fetchJson(url: string) {
  const response = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`ListenBrainz HTTP ${response.status}`);
  }

  return response.json();
}

function getListenBrainzTrack(listen: any) {
  const metadata = listen?.track_metadata || {};
  const additional = metadata?.additional_info || {};
  const mapping = metadata?.mbid_mapping || {};

  let spotifyId =
    additional.spotify_id || additional.spotify_track_id || "";

  if (spotifyId.startsWith("spotify:track:")) {
    spotifyId = spotifyId.split(":").pop() || "";
  }

  return {
    name: metadata.track_name || "Nothing playing",
    artist: metadata.artist_name || "Unknown artist",
    album: metadata.release_name || "",
    dateUts: listen?.listened_at ?? null,
    spotifyId,
    releaseMbid: mapping.release_mbid || "",
  };
}

async function getListenBrainzArtwork(name: string, artist: string) {
  if (!name || name === "Nothing playing") return "";

  try {
    const query = encodeURIComponent(`${name} ${artist}`);
    const response = await fetch(
      `https://itunes.apple.com/search?term=${query}&entity=song&limit=1`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) return "";

    const data = await response.json();

    return (
      data?.results?.[0]?.artworkUrl100?.replace(
        "100x100bb.jpg",
        "1200x1200bb.jpg"
      ) || ""
    );
  } catch (error) {
    console.error("ListenBrainz artwork lookup failed:", error);
    return "";
  }
}

async function getAccentColor(image: string) {
  let accentColor = "#9ca3af";

  try {
    if (image) {
      const palette = await Vibrant.from(image).getPalette();

      accentColor =
        palette.Vibrant?.hex ||
        palette.DarkVibrant?.hex ||
        palette.LightVibrant?.hex ||
        palette.Muted?.hex ||
        "#9ca3af";
    }
  } catch (error) {
    console.error("Color extraction failed:", error);
  }

  return accentColor;
}

async function getSpotifyCurrentlyPlaying() {
  const accessToken = await getSpotifyAccessToken();

  const response = await fetch(
    "https://api.spotify.com/v1/me/player/currently-playing",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    }
  );

  if (response.status === 204) return null;

  if (!response.ok) {
    throw new Error(`Spotify playback API HTTP ${response.status}`);
  }

  const data = await response.json();

  if (data?.is_playing !== true || !data?.item) {
    return null;
  }

  const item = data.item;
  const artists = item.artists || [];
  const albumImages = item.album?.images || [];

  const image =
    albumImages.find((img: { width?: number }) => (img.width || 0) >= 300)
      ?.url ||
    albumImages[0]?.url ||
    "";

  return {
    name: item.name || "Unknown track",
    artist: artists.map((artist: { name: string }) => artist.name).join(", "),
    album: item.album?.name || "",
    image,
    url: item.external_urls?.spotify || "",
    spotifyId: item.id || "",
    dateUts: null,
    nowPlaying: true,
  };
}

export async function GET() {
  try {
    // Keep the ListenBrainz playcount available for the existing card.
    const countPromise = fetchJson(
      `${LISTENBRAINZ_API}/user/${encodeURIComponent(username)}/listen-count`
    ).catch((error) => {
      console.error("ListenBrainz count request failed:", error);
      return null;
    });

    // Spotify takes priority for instant live playback.
    let spotifyTrack = null;

    try {
      spotifyTrack = await getSpotifyCurrentlyPlaying();
    } catch (error) {
      console.error(
        "Spotify live playback unavailable; using ListenBrainz:",
        error
      );
    }

    const countResult = await countPromise;
    const playcount = String(countResult?.payload?.count ?? 0);

    if (spotifyTrack) {
      const accentColor = await getAccentColor(spotifyTrack.image);

      return NextResponse.json(
        {
          name: spotifyTrack.name,
          artist: spotifyTrack.artist,
          album: spotifyTrack.album,
          image: spotifyTrack.image,
          accentColor,
          textColor: "#ffffff",
          nowPlaying: true,
          url: spotifyTrack.url,
          dateUts: null,
          username,
          realname: "",
          avatar: "/lastfm.gif",
          playcount,
          source: "spotify",
        },
        {
          headers: { "Cache-Control": "no-store, max-age=0" },
        }
      );
    }

    // Spotify is idle or unavailable: fall back to ListenBrainz.
    const encodedUsername = encodeURIComponent(username);

    const [playingResult, recentResult] = await Promise.all([
      fetchJson(
        `${LISTENBRAINZ_API}/user/${encodedUsername}/playing-now`
      ),
      fetchJson(
        `${LISTENBRAINZ_API}/user/${encodedUsername}/listens?count=1`
      ),
    ]);

    const playingListen = playingResult?.payload?.listens?.[0] || null;
    const recentListen = recentResult?.payload?.listens?.[0] || null;

    const listenBrainzNowPlaying =
      playingResult?.payload?.playing_now === true && !!playingListen;

    const selectedListen = listenBrainzNowPlaying
      ? playingListen
      : recentListen;

    const track = getListenBrainzTrack(selectedListen);
    const image = await getListenBrainzArtwork(track.name, track.artist);
    const accentColor = await getAccentColor(image);

    const spotifyUrl = track.spotifyId
      ? `https://open.spotify.com/track/${track.spotifyId}`
      : "";

    return NextResponse.json(
      {
        name: track.name,
        artist: track.artist,
        album: track.album,
        image,
        accentColor,
        textColor: "#ffffff",
        nowPlaying: listenBrainzNowPlaying,
        url: spotifyUrl,
        dateUts: track.dateUts,
        username,
        realname: "",
        avatar: "/lastfm.gif",
        playcount,
        source: "listenbrainz",
      },
      {
        headers: { "Cache-Control": "no-store, max-age=0" },
      }
    );
  } catch (error) {
    console.error("Hybrid music API error:", error);

    return NextResponse.json(
      {
        error: "Music API request failed",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      {
        status: 502,
        headers: { "Cache-Control": "no-store, max-age=0" },
      }
    );
  }
}
