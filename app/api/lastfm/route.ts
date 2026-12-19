
import { NextResponse } from "next/server";
import { Vibrant } from "node-vibrant/node";

const username = "Subho_X";
const API = "https://api.listenbrainz.org/1";

export const dynamic = "force-dynamic";

async function fetchJson(url: string) {
  const response = await fetch(url, {
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`ListenBrainz HTTP ${response.status}`);
  }

  return response.json();
}

function getTrack(listen: any) {
  const metadata = listen?.track_metadata || {};
  const additional = metadata?.additional_info || {};
  const mapping = metadata?.mbid_mapping || {};

  return {
    name: metadata.track_name || "Nothing playing",
    artist: metadata.artist_name || "Unknown artist",
    album: metadata.release_name || "",
    dateUts: listen?.listened_at ?? null,

    // Spotify IDs are optional in ListenBrainz metadata.
    spotifyId:
      additional.spotify_id ||
      additional.spotify_track_id ||
      "",
    
    // MusicBrainz mapping may provide a canonical release.
    releaseMbid: mapping.release_mbid || "",
  };
}

async function getArtwork(name: string, artist: string) {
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
    console.error("Artwork lookup failed:", error);
    return "";
  }
}

export async function GET() {
  try {
    const encodedUsername = encodeURIComponent(username);

    const [playingResult, recentResult, countResult] =
      await Promise.all([
        fetchJson(
          `${API}/user/${encodedUsername}/playing-now`
        ),
        fetchJson(
          `${API}/user/${encodedUsername}/listens?count=1`
        ),
        fetchJson(
          `${API}/user/${encodedUsername}/listen-count`
        ),
      ]);

    const playingListen =
      playingResult?.payload?.listens?.[0] || null;

    const recentListen =
      recentResult?.payload?.listens?.[0] || null;

    const nowPlaying =
      playingResult?.payload?.playing_now === true &&
      !!playingListen;

    const selectedListen = nowPlaying
      ? playingListen
      : recentListen;

    const track = getTrack(selectedListen);

    const image = await getArtwork(
      track.name,
      track.artist
    );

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

    const spotifyUrl = track.spotifyId
      ? `https://open.spotify.com/track/${track.spotifyId}`
      : "#";

    return NextResponse.json(
      {
        name: track.name,
        artist: track.artist,
        album: track.album,
        image,

        accentColor,
        textColor: "#ffffff",

        nowPlaying,
        url: spotifyUrl,
        dateUts: track.dateUts,

        username,
        realname: "",
        avatar: "/lastfm.gif",
        playcount: String(
          countResult?.payload?.count ?? 0
        ),
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("ListenBrainz API error:", error);

    return NextResponse.json(
      {
        error: "ListenBrainz API request failed",
        message:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      { status: 502 }
    );
  }
}
