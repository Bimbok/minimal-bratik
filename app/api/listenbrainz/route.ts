import { NextResponse } from "next/server";
import { PORTFOLIO_DATA, MusicData, MusicTrack, MusicArtist } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

interface ListenBrainzTrackMetadata {
  track_name?: string;
  artist_name?: string;
  release_name?: string;
  additional_info?: {
    media_player?: string;
    submission_client?: string;
  };
  mbid_mapping?: {
    recording_mbid?: string;
    release_mbid?: string;
    caa_id?: number | string;
    caa_release_mbid?: string;
    artists?: Array<{
      artist_credit_name?: string;
      artist_mbid?: string;
    }>;
  };
}

interface ListenBrainzListen {
  listened_at?: number;
  inserted_at?: number;
  track_metadata: ListenBrainzTrackMetadata;
}

function resolveCoverUrl(mapping?: ListenBrainzTrackMetadata["mbid_mapping"]): string | undefined {
  if (!mapping) return undefined;
  const caaId = mapping.caa_id;
  const caaRel = mapping.caa_release_mbid;
  const rel = mapping.release_mbid;

  if (caaId && caaRel) {
    return `https://archive.org/download/mbid-${caaRel}/mbid-${caaRel}-${caaId}_thumb250.jpg`;
  }
  if (caaRel) {
    return `https://coverartarchive.org/release/${caaRel}/front-250.jpg`;
  }
  if (rel) {
    return `https://coverartarchive.org/release/${rel}/front-250.jpg`;
  }
  return undefined;
}

function formatRelativeTime(ts?: number): string {
  if (!ts) return "Recently";
  const now = Math.floor(Date.now() / 1000);
  const diff = Math.max(0, now - ts);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(ts * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export async function fetchListenBrainzData(username: string, token: string): Promise<MusicData> {
  const fallback = PORTFOLIO_DATA.hobbies.music;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

  const headers: Record<string, string> = {
    "User-Agent": "MiniPortfolio/1.0 (contact@bimbok.dev)",
  };
  if (token) {
    headers["Authorization"] = `Token ${token}`;
  }

  const [
    nowPlayingRes,
    listensRes,
    countRes,
    artistsRes,
    feedbackRes,
    weekRes,
    topRecRes,
  ] = await Promise.allSettled([
    fetch(`https://api.listenbrainz.org/1/user/${encodeURIComponent(username)}/playing-now`, {
      headers,
      signal: controller.signal,
      cache: "no-store",
    }),
    fetch(`https://api.listenbrainz.org/1/user/${encodeURIComponent(username)}/listens?count=15`, {
      headers,
      signal: controller.signal,
      cache: "no-store",
    }),
    fetch(`https://api.listenbrainz.org/1/user/${encodeURIComponent(username)}/listen-count`, {
      headers,
      signal: controller.signal,
      next: { revalidate: 30 },
    }),
    fetch(`https://api.listenbrainz.org/1/stats/user/${encodeURIComponent(username)}/artists?range=all_time&count=6`, {
      headers,
      signal: controller.signal,
      next: { revalidate: 120 },
    }),
    fetch(`https://api.listenbrainz.org/1/feedback/user/${encodeURIComponent(username)}/get-feedback?score=1`, {
      headers,
      signal: controller.signal,
      next: { revalidate: 120 },
    }),
    fetch(`https://api.listenbrainz.org/1/stats/user/${encodeURIComponent(username)}/listening-activity?range=this_week`, {
      headers,
      signal: controller.signal,
      next: { revalidate: 120 },
    }),
    fetch(`https://api.listenbrainz.org/1/stats/user/${encodeURIComponent(username)}/recordings?range=all_time&count=1`, {
      headers,
      signal: controller.signal,
      next: { revalidate: 120 },
    }),
  ]);

  clearTimeout(timeoutId);

  let totalListens = fallback?.stats.scrobbles || 1875;
  let totalArtists = fallback?.stats.artists || 457;
  let totalLoved = fallback?.stats.lovedTracks || 131;
  let listensThisWeek = fallback?.stats.scrobblesThisWeek || 311;
  let recentTracks: MusicTrack[] = fallback?.recentTracks || [];
  let nowPlayingTrack: MusicTrack | null = null;
  let topArtists: MusicArtist[] = fallback?.topArtists || [];
  let topTrack: MusicTrack | undefined = fallback?.topTrack;

  // 1. Total listen count
  if (countRes.status === "fulfilled" && countRes.value.ok) {
    try {
      const data = await countRes.value.json();
      if (typeof data?.payload?.count === "number") {
        totalListens = data.payload.count;
      }
    } catch {}
  }

  // 2. Total artist count and Top Artists
  if (artistsRes.status === "fulfilled" && artistsRes.value.ok) {
    try {
      const data = await artistsRes.value.json();
      if (typeof data?.payload?.total_artist_count === "number") {
        totalArtists = data.payload.total_artist_count;
      }
      if (Array.isArray(data?.payload?.artists)) {
        const artistMap = new Map<string, MusicArtist>();
        for (const a of data.payload.artists as Array<{
          artist_name?: string;
          listen_count?: number;
          artist_mbid?: string;
        }>) {
          const name = (a.artist_name || "").trim();
          if (!name) continue;
          const key = name.toLowerCase();
          const url = a.artist_mbid
            ? `https://musicbrainz.org/artist/${a.artist_mbid}`
            : `https://listenbrainz.org/user/${encodeURIComponent(username)}/`;
          const count = typeof a.listen_count === "number" ? a.listen_count : 0;

          const existing = artistMap.get(key);
          if (existing) {
            existing.playcount = (existing.playcount || 0) + count;
            if (!existing.url?.includes("musicbrainz.org") && a.artist_mbid) {
              existing.url = url;
            }
          } else {
            artistMap.set(key, { name, playcount: count, url });
          }
        }
        topArtists = Array.from(artistMap.values()).sort(
          (a, b) => (b.playcount || 0) - (a.playcount || 0)
        );
      }
    } catch {}
  }

  // 3. Loved / feedback tracks count
  if (feedbackRes.status === "fulfilled" && feedbackRes.value.ok) {
    try {
      const data = await feedbackRes.value.json();
      if (typeof data?.total_count === "number") {
        totalLoved = data.total_count;
      } else if (Array.isArray(data?.feedback)) {
        totalLoved = data.feedback.length;
      }
    } catch {}
  }

  // 4. Listens this week
  if (weekRes.status === "fulfilled" && weekRes.value.ok) {
    try {
      const data = await weekRes.value.json();
      const activity = data?.payload?.listening_activity;
      if (Array.isArray(activity) && activity.length > 0) {
        listensThisWeek = (activity as Array<{ listen_count?: number }>).reduce(
          (sum: number, item) => sum + (item.listen_count || 0),
          0
        );
      }
    } catch {}
  }

  // 5. Playing Now
  if (nowPlayingRes.status === "fulfilled" && nowPlayingRes.value.ok) {
    try {
      const data = await nowPlayingRes.value.json();
      const listens = data?.payload?.listens;
      if (Array.isArray(listens) && listens.length > 0) {
        const item: ListenBrainzListen = listens[0];
        const meta = item.track_metadata || {};
        const cover = resolveCoverUrl(meta.mbid_mapping);
        const recMbid = meta.mbid_mapping?.recording_mbid;

        nowPlayingTrack = {
          name: meta.track_name || "Unknown Track",
          artist: meta.artist_name || "Unknown Artist",
          album: meta.release_name || "",
          imageUrl: cover,
          url: recMbid
            ? `https://musicbrainz.org/recording/${recMbid}`
            : `https://listenbrainz.org/user/${encodeURIComponent(username)}/`,
          nowPlaying: true,
          playedAt: "Now Playing",
        };
      }
    } catch {}
  }

  // 6. Recent Listens
  if (listensRes.status === "fulfilled" && listensRes.value.ok) {
    try {
      const data = await listensRes.value.json();
      const rawListens = data?.payload?.listens;
      if (Array.isArray(rawListens)) {
        recentTracks = rawListens.map((item: ListenBrainzListen) => {
          const meta = item.track_metadata || {};
          const cover = resolveCoverUrl(meta.mbid_mapping);
          const recMbid = meta.mbid_mapping?.recording_mbid;

          return {
            name: meta.track_name || "Unknown Track",
            artist: meta.artist_name || "Unknown Artist",
            album: meta.release_name || "",
            imageUrl: cover,
            url: recMbid
              ? `https://musicbrainz.org/recording/${recMbid}`
              : `https://listenbrainz.org/user/${encodeURIComponent(username)}/`,
            nowPlaying: false,
            playedAt: formatRelativeTime(item.listened_at),
          };
        });
      }
    } catch {}
  }

  // If nowPlayingTrack exists, ensure it is at the front of recentTracks
  if (nowPlayingTrack) {
    recentTracks = [nowPlayingTrack, ...recentTracks.filter(t => !t.nowPlaying)];
  }

  // 7. Top All-Time Recording (Current Obsession)
  if (topRecRes.status === "fulfilled" && topRecRes.value.ok) {
    try {
      const data = await topRecRes.value.json();
      const topRec = data?.payload?.recordings?.[0];
      if (topRec) {
        const caaId = topRec.caa_id;
        const caaRel = topRec.caa_release_mbid || topRec.release_mbid;
        let topImg: string | undefined = undefined;
        if (caaId && caaRel) {
          topImg = `https://archive.org/download/mbid-${caaRel}/mbid-${caaRel}-${caaId}_thumb250.jpg`;
        } else if (caaRel) {
          topImg = `https://coverartarchive.org/release/${caaRel}/front-250.jpg`;
        }

        topTrack = {
          name: topRec.track_name || "Haal Kya Hai Dilon Ka",
          artist: topRec.artist_name || "Kishore Kumar",
          album: topRec.release_name || "Anokhi Ada",
          imageUrl: topImg || fallback?.topTrack?.imageUrl,
          url: topRec.recording_mbid
            ? `https://musicbrainz.org/recording/${topRec.recording_mbid}`
            : `https://listenbrainz.org/user/${encodeURIComponent(username)}/`,
        };
      }
    } catch {}
  }

  return {
    listenbrainzUsername: username,
    listenbrainzProfileUrl: `https://listenbrainz.org/user/${encodeURIComponent(username)}/`,
    lastfmUsername: username,
    lastfmProfileUrl: `https://listenbrainz.org/user/${encodeURIComponent(username)}/`,
    stats: {
      scrobbles: totalListens,
      artists: totalArtists,
      lovedTracks: totalLoved,
      scrobblesThisWeek: listensThisWeek,
    },
    topTrack,
    nowPlaying: nowPlayingTrack,
    recentTracks,
    topArtists,
    topGenres: fallback?.topGenres || ["Bollywood", "Indian Indie", "Sufi & Acoustic", "Romantic", "Classic Hindi"],
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username =
    searchParams.get("username") ||
    process.env.LISTENBRAINZ_USERNAME ||
    process.env.NEXT_PUBLIC_LISTENBRAINZ_USERNAME ||
    PORTFOLIO_DATA.hobbies.music?.listenbrainzUsername ||
    "bimbok";

  const token =
    process.env.LISTENBRAINZ_TOKEN ||
    process.env.NEXT_PUBLIC_LISTENBRAINZ_TOKEN ||
    "97c7c0fd-4dca-4fab-9f37-117d642dc5ef";

  try {
    const music = await fetchListenBrainzData(username, token);
    return NextResponse.json({
      success: true,
      isLiveSynced: true,
      music,
    });
  } catch (error) {
    console.error("ListenBrainz API Error:", error);
    return NextResponse.json({
      success: true,
      isLiveSynced: false,
      music: PORTFOLIO_DATA.hobbies.music,
    });
  }
}
