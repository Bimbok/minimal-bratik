import dns from "node:dns";
import { PORTFOLIO_DATA, MusicData, MusicTrack, MusicArtist } from "@/lib/portfolio-data";

// Prefer IPv4 DNS resolution so environments with broken IPv6 routes don't stall on happy-eyeballs
try {
  dns.setDefaultResultOrder("ipv4first");
} catch {
  // Ignore on runtimes that don't expose setDefaultResultOrder
}

const LB_BASE = "https://api.listenbrainz.org/1";
const USER_AGENT = "MiniPortfolio/1.0 (https://github.com/Bimbok/minimal-bratik)";

const LIVE_CACHE_TTL_MS = 10_000;
const STATS_CACHE_TTL_MS = 120_000;
const ARTWORK_HIT_TTL_MS = 24 * 60 * 60 * 1000;
const ARTWORK_MISS_TTL_MS = 15 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8_000;

interface ListenBrainzMbidMapping {
  recording_mbid?: string;
  release_mbid?: string;
  caa_id?: number | string;
  caa_release_mbid?: string;
  artists?: Array<{
    artist_credit_name?: string;
    artist_mbid?: string;
    join_phrase?: string;
  }>;
}

interface ListenBrainzTrackMetadata {
  track_name?: string;
  artist_name?: string;
  release_name?: string;
  additional_info?: {
    media_player?: string;
    submission_client?: string;
    music_service?: string;
    music_service_name?: string;
    origin_url?: string;
    recording_msid?: string;
  };
  mbid_mapping?: ListenBrainzMbidMapping;
}

interface ListenBrainzListen {
  listened_at?: number;
  inserted_at?: number;
  playing_now?: boolean;
  recording_msid?: string;
  track_metadata?: ListenBrainzTrackMetadata;
}

interface ListenBrainzFeedbackItem {
  created?: number;
  score?: number;
  recording_mbid?: string | null;
  recording_msid?: string | null;
  track_metadata?: ListenBrainzTrackMetadata;
}

interface ListenBrainzTopRecording {
  track_name?: string;
  artist_name?: string;
  release_name?: string;
  listen_count?: number;
  recording_mbid?: string;
  release_mbid?: string;
  caa_id?: number | string;
  caa_release_mbid?: string;
}

interface ArtworkCacheEntry {
  url?: string;
  album?: string;
  recordingMbid?: string;
  expiresAt: number;
}

interface LiveCacheEntry {
  fetchedAt: number;
  nowPlaying: MusicTrack | null;
  recentTracks: MusicTrack[];
}

interface StatsCacheEntry {
  fetchedAt: number;
  totalListens: number;
  totalArtists: number;
  totalLoved: number;
  listensThisWeek: number;
  topArtists: MusicArtist[];
  topTrack?: MusicTrack;
  topTracks: MusicTrack[];
  lovedTracks: MusicTrack[];
}

interface GlobalListenBrainzState {
  liveCache: Map<string, LiveCacheEntry>;
  statsCache: Map<string, StatsCacheEntry>;
  artworkCache: Map<string, ArtworkCacheEntry>;
  inFlight: Map<string, Promise<MusicData>>;
  rateLimitedUntil: number;
}

const globalForLb = globalThis as typeof globalThis & {
  __listenbrainzState?: GlobalListenBrainzState;
};

const state: GlobalListenBrainzState =
  globalForLb.__listenbrainzState ??
  (globalForLb.__listenbrainzState = {
    liveCache: new Map(),
    statsCache: new Map(),
    artworkCache: new Map(),
    inFlight: new Map(),
    rateLimitedUntil: 0,
  });

function resolveCaaCoverUrl(mapping?: {
  caa_id?: number | string;
  caa_release_mbid?: string;
  release_mbid?: string;
}): string | undefined {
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

function extractYouTubeThumbnail(originUrl?: string): string | undefined {
  if (!originUrl) return undefined;
  try {
    const parsed = new URL(originUrl);
    if (
      parsed.hostname.includes("youtube.com") ||
      parsed.hostname === "youtu.be"
    ) {
      const videoId =
        parsed.searchParams.get("v") ||
        (parsed.hostname === "youtu.be" ? parsed.pathname.slice(1) : null);
      if (videoId && /^[A-Za-z0-9_-]{6,15}$/.test(videoId)) {
        return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
      }
    }
  } catch {
    // Ignore malformed URLs
  }
  return undefined;
}

function isSpecificTrackUrl(originUrl?: string): boolean {
  if (!originUrl) return false;
  try {
    const parsed = new URL(originUrl);
    if (parsed.pathname === "/" && !parsed.searchParams.get("v")) return false;
    return true;
  } catch {
    return false;
  }
}

function buildTrackUrl(
  recMbid: string | undefined,
  originUrl: string | undefined,
  username: string
): string {
  if (recMbid) return `https://musicbrainz.org/recording/${recMbid}`;
  if (isSpecificTrackUrl(originUrl)) return originUrl as string;
  return `https://listenbrainz.org/user/${encodeURIComponent(username)}/`;
}

function formatRelativeTime(ts?: number): string {
  if (!ts) return "Recently";
  const now = Math.floor(Date.now() / 1000);
  const diff = Math.max(0, now - ts);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(ts * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function normalizeForCompare(value: string): string {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function splitArtistNames(artistName: string): string[] {
  return artistName
    .split(/,|\s&\s|\sand\s|\bfeat\.?\b|\bft\.?\b/i)
    .map((part) => part.trim())
    .filter((part) => part.length > 1);
}

function trackKey(trackName: string, artistName: string): string {
  return `${normalizeForCompare(trackName)}::${normalizeForCompare(splitArtistNames(artistName)[0] || artistName)}`;
}

function updateRateLimitFromResponse(res: Response) {
  const remainingRaw = res.headers.get("x-ratelimit-remaining");
  const resetInRaw = res.headers.get("x-ratelimit-reset-in");
  const resetIn = resetInRaw ? Number.parseFloat(resetInRaw) : NaN;

  if (res.status === 429) {
    const backoffMs = Number.isFinite(resetIn) && resetIn > 0 ? resetIn * 1000 : 10_000;
    state.rateLimitedUntil = Date.now() + Math.min(backoffMs, 60_000);
    return;
  }

  if (remainingRaw !== null) {
    const remaining = Number.parseInt(remainingRaw, 10);
    if (Number.isFinite(remaining) && remaining <= 1) {
      const waitMs = Number.isFinite(resetIn) && resetIn > 0 ? resetIn * 1000 : 2_000;
      state.rateLimitedUntil = Date.now() + Math.min(waitMs, 30_000);
    }
  }
}

async function fetchJsonWithTimeout(url: string, headers: Record<string, string>): Promise<{ ok: boolean; status: number; data: unknown } | null> {
  try {
    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: "no-store",
    });
    updateRateLimitFromResponse(res);
    if (!res.ok) return { ok: false, status: res.status, data: null };
    const data = await res.json();
    return { ok: true, status: res.status, data };
  } catch {
    return null;
  }
}

async function lookupListenBrainzMetadata(
  trackName: string,
  artistName: string,
  token: string
): Promise<{ url?: string; album?: string; recordingMbid?: string } | null> {
  if (!token) return null;
  if (Date.now() < state.rateLimitedUntil) return null;

  const primaryArtist = splitArtistNames(artistName)[0] || artistName;
  const params = new URLSearchParams({
    recording_name: trackName,
    artist_name: primaryArtist,
    metadata: "true",
    inc: "release",
  });

  const res = await fetchJsonWithTimeout(`${LB_BASE}/metadata/lookup/?${params.toString()}`, {
    "User-Agent": USER_AGENT,
    Authorization: `Token ${token}`,
  });

  if (!res || !res.ok) return null;
  try {
    const data = res.data as {
      recording_mbid?: string;
      release_mbid?: string;
      metadata?: { release?: { caa_id?: number | string; caa_release_mbid?: string; name?: string } };
    };
    const recordingMbid = typeof data?.recording_mbid === "string" ? data.recording_mbid : undefined;
    const releaseMbid = typeof data?.release_mbid === "string" ? data.release_mbid : undefined;
    const releaseMeta = data?.metadata?.release;
    const caaId = releaseMeta?.caa_id;
    const caaRel = releaseMeta?.caa_release_mbid || releaseMbid;
    const album =
      typeof releaseMeta?.name === "string" && releaseMeta.name.trim()
        ? releaseMeta.name.trim()
        : undefined;

    const url = resolveCaaCoverUrl({
      caa_id: caaId,
      caa_release_mbid: caaRel,
      release_mbid: releaseMbid,
    });

    if (url || album || recordingMbid) {
      return { url, album, recordingMbid };
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

interface ItunesTrackResult {
  trackName?: string;
  artistName?: string;
  collectionName?: string;
  artworkUrl100?: string;
}

async function lookupItunesArtwork(
  trackName: string,
  artistName: string
): Promise<{ url?: string; album?: string } | null> {
  const normTrack = normalizeForCompare(trackName);
  if (!normTrack) return null;

  const candidates = splitArtistNames(artistName);
  const searchTerms = [
    `${trackName} ${candidates[0] || ""}`.trim(),
    ...(candidates.length > 1 ? [`${trackName} ${candidates[1]}`.trim()] : []),
  ];

  for (const term of searchTerms) {
    try {
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=3`;
      const res = await fetch(url, {
        headers: { "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(6_000),
        cache: "no-store",
      });
      if (!res.ok) continue;

      const data = await res.json();
      const results: ItunesTrackResult[] = Array.isArray(data?.results) ? data.results : [];
      if (results.length === 0) continue;

      // Prefer a match whose normalized title closely matches
      const match =
        results.find((r) => {
          const rTitle = normalizeForCompare(r.trackName || "");
          return rTitle && (rTitle === normTrack || rTitle.includes(normTrack) || normTrack.includes(rTitle));
        }) || null;

      if (!match) continue;

      const artUrl = match.artworkUrl100
        ? match.artworkUrl100.replace(/\/100x100bb\.(jpg|png)$/i, "/300x300bb.$1")
        : undefined;
      const album =
        typeof match.collectionName === "string" && match.collectionName.trim()
          ? match.collectionName.trim()
          : undefined;

      if (artUrl) {
        return { url: artUrl, album };
      }
    } catch {
      // Try next term
    }
  }

  return null;
}

async function enrichTrackArtwork(
  track: MusicTrack,
  options: { originUrl?: string; token: string; allowNetwork: boolean }
): Promise<MusicTrack> {
  if (track.imageUrl) return track;

  const key = trackKey(track.name, track.artist);
  const cached = state.artworkCache.get(key);
  const now = Date.now();

  if (cached && cached.expiresAt > now) {
    return {
      ...track,
      imageUrl: cached.url || extractYouTubeThumbnail(options.originUrl),
      album: track.album || cached.album,
      url:
        cached.recordingMbid && !track.url?.includes("musicbrainz.org")
          ? `https://musicbrainz.org/recording/${cached.recordingMbid}`
          : track.url,
    };
  }

  if (!options.allowNetwork) {
    const ytThumb = extractYouTubeThumbnail(options.originUrl);
    return ytThumb ? { ...track, imageUrl: ytThumb } : track;
  }

  // Tier 1: iTunes Search API (separate rate limit, superior Bollywood/YTM coverage)
  let resolvedUrl: string | undefined;
  let resolvedAlbum: string | undefined;
  let resolvedMbid: string | undefined;

  const itunes = await lookupItunesArtwork(track.name, track.artist);
  if (itunes) {
    resolvedUrl = itunes.url;
    resolvedAlbum = itunes.album;
  }

  // Tier 2: ListenBrainz Metadata Lookup (only if iTunes missed and token is set)
  if (!resolvedUrl && options.token) {
    const lbMeta = await lookupListenBrainzMetadata(track.name, track.artist, options.token);
    if (lbMeta) {
      resolvedUrl = lbMeta.url;
      resolvedAlbum = resolvedAlbum || lbMeta.album;
      resolvedMbid = lbMeta.recordingMbid;
    }
  }

  state.artworkCache.set(key, {
    url: resolvedUrl,
    album: resolvedAlbum,
    recordingMbid: resolvedMbid,
    expiresAt: now + (resolvedUrl ? ARTWORK_HIT_TTL_MS : ARTWORK_MISS_TTL_MS),
  });

  // Bound artwork cache size in long-lived processes
  if (state.artworkCache.size > 400) {
    const oldestKey = state.artworkCache.keys().next().value;
    if (oldestKey) state.artworkCache.delete(oldestKey);
  }

  const finalImage = resolvedUrl || extractYouTubeThumbnail(options.originUrl);

  return {
    ...track,
    imageUrl: finalImage,
    album: track.album || resolvedAlbum,
    url:
      resolvedMbid && !track.url?.includes("musicbrainz.org")
        ? `https://musicbrainz.org/recording/${resolvedMbid}`
        : track.url,
  };
}

async function fetchLiveTier(
  username: string,
  headers: Record<string, string>,
  token: string
): Promise<LiveCacheEntry | null> {
  const encodedUser = encodeURIComponent(username);
  const [nowPlayingRes, listensRes] = await Promise.all([
    fetchJsonWithTimeout(`${LB_BASE}/user/${encodedUser}/playing-now`, headers),
    fetchJsonWithTimeout(`${LB_BASE}/user/${encodedUser}/listens?count=15`, headers),
  ]);

  let nowPlaying: MusicTrack | null = null;
  let nowPlayingOrigin: string | undefined;

  if (nowPlayingRes && nowPlayingRes.ok) {
    try {
      const data = nowPlayingRes.data as { payload?: { listens?: ListenBrainzListen[]; playing_now?: boolean } };
      const listens: ListenBrainzListen[] = Array.isArray(data?.payload?.listens)
        ? data.payload.listens
        : [];
      if (listens.length > 0 && data?.payload?.playing_now !== false) {
        const meta = listens[0].track_metadata || {};
        const mapping = meta.mbid_mapping;
        nowPlayingOrigin = meta.additional_info?.origin_url;
        nowPlaying = {
          id: mapping?.recording_mbid || listens[0].recording_msid || "now-playing",
          name: meta.track_name || "Unknown Track",
          artist: meta.artist_name || "Unknown Artist",
          album: meta.release_name || "",
          imageUrl: resolveCaaCoverUrl(mapping),
          url: buildTrackUrl(mapping?.recording_mbid, nowPlayingOrigin, username),
          nowPlaying: true,
          playedAt: "Now Playing",
        };
      }
    } catch {
      // Ignore parse error
    }
  }

  let recentItems: Array<{ track: MusicTrack; originUrl?: string }> = [];

  if (listensRes && listensRes.ok) {
    try {
      const data = listensRes.data as { payload?: { listens?: ListenBrainzListen[] } };
      const rawListens: ListenBrainzListen[] = Array.isArray(data?.payload?.listens)
        ? data.payload.listens
        : [];
      recentItems = rawListens.map((item, idx) => {
        const meta = item.track_metadata || {};
        const mapping = meta.mbid_mapping;
        const originUrl = meta.additional_info?.origin_url;
        return {
          originUrl,
          track: {
            id: `${item.recording_msid || mapping?.recording_mbid || "listen"}-${item.listened_at || idx}`,
            name: meta.track_name || "Unknown Track",
            artist: meta.artist_name || "Unknown Artist",
            album: meta.release_name || "",
            imageUrl: resolveCaaCoverUrl(mapping),
            url: buildTrackUrl(mapping?.recording_mbid, originUrl, username),
            nowPlaying: false,
            playedAt: formatRelativeTime(item.listened_at),
          },
        };
      });
    } catch {
      // Ignore parse error
    }
  }

  if (!nowPlaying && recentItems.length === 0) {
    return null;
  }

  // Enrich missing artwork for nowPlaying + unique recent tracks (cap external lookups to 8 per live refresh)
  const enrichedMap = new Map<string, MusicTrack>();
  const lookupQueue: Array<{ track: MusicTrack; originUrl?: string; key: string }> = [];

  if (nowPlaying && !nowPlaying.imageUrl) {
    const k = trackKey(nowPlaying.name, nowPlaying.artist);
    lookupQueue.push({ track: nowPlaying, originUrl: nowPlayingOrigin, key: k });
  }

  for (const item of recentItems) {
    if (!item.track.imageUrl) {
      const k = trackKey(item.track.name, item.track.artist);
      if (!lookupQueue.some((q) => q.key === k) && lookupQueue.length < 10) {
        lookupQueue.push({ track: item.track, originUrl: item.originUrl, key: k });
      }
    }
  }

  if (lookupQueue.length > 0) {
    const results = await Promise.all(
      lookupQueue.map((entry) =>
        enrichTrackArtwork(entry.track, {
          originUrl: entry.originUrl,
          token,
          allowNetwork: true,
        }).then((enriched) => ({ key: entry.key, enriched }))
      )
    );
    for (const r of results) {
      enrichedMap.set(r.key, r.enriched);
    }
  }

  if (nowPlaying && !nowPlaying.imageUrl) {
    const hit = enrichedMap.get(trackKey(nowPlaying.name, nowPlaying.artist));
    if (hit) {
      nowPlaying = {
        ...nowPlaying,
        imageUrl: hit.imageUrl,
        album: nowPlaying.album || hit.album,
        url: hit.url || nowPlaying.url,
      };
    }
  }

  const recentTracks = recentItems.map(({ track, originUrl }) => {
    if (track.imageUrl) return track;
    const hit = enrichedMap.get(trackKey(track.name, track.artist));
    if (hit) {
      return {
        ...track,
        imageUrl: hit.imageUrl,
        album: track.album || hit.album,
        url: hit.url || track.url,
      };
    }
    const ytThumb = extractYouTubeThumbnail(originUrl);
    return ytThumb ? { ...track, imageUrl: ytThumb } : track;
  });

  return {
    fetchedAt: Date.now(),
    nowPlaying,
    recentTracks,
  };
}

async function fetchStatsTier(
  username: string,
  headers: Record<string, string>,
  token: string,
  prev: StatsCacheEntry | undefined
): Promise<StatsCacheEntry> {
  const fallback = PORTFOLIO_DATA.hobbies.music;
  const encodedUser = encodeURIComponent(username);

  const [countRes, artistsRes, feedbackRes, weekRes, topRecRes] = await Promise.all([
    fetchJsonWithTimeout(`${LB_BASE}/user/${encodedUser}/listen-count`, headers),
    fetchJsonWithTimeout(`${LB_BASE}/stats/user/${encodedUser}/artists?range=all_time&count=25`, headers),
    fetchJsonWithTimeout(
      `${LB_BASE}/feedback/user/${encodedUser}/get-feedback?score=1&count=25&metadata=true`,
      headers
    ),
    fetchJsonWithTimeout(
      `${LB_BASE}/stats/user/${encodedUser}/listening-activity?range=this_week`,
      headers
    ),
    fetchJsonWithTimeout(
      `${LB_BASE}/stats/user/${encodedUser}/recordings?range=all_time&count=10`,
      headers
    ),
  ]);

  let totalListens = prev?.totalListens ?? fallback?.stats.scrobbles ?? 0;
  let totalArtists = prev?.totalArtists ?? fallback?.stats.artists ?? 0;
  let totalLoved = prev?.totalLoved ?? fallback?.stats.lovedTracks ?? 0;
  let listensThisWeek = prev?.listensThisWeek ?? fallback?.stats.scrobblesThisWeek ?? 0;
  let topArtists: MusicArtist[] = prev?.topArtists ?? fallback?.topArtists ?? [];
  let topTracks: MusicTrack[] = prev?.topTracks ?? [];
  let topTrack: MusicTrack | undefined = prev?.topTrack ?? fallback?.topTrack;
  let lovedTracks: MusicTrack[] = prev?.lovedTracks ?? [];

  if (countRes && countRes.ok) {
    try {
      const data = countRes.data as { payload?: { count?: number } };
      if (typeof data?.payload?.count === "number") {
        totalListens = data.payload.count;
      }
    } catch {}
  }

  if (artistsRes && artistsRes.ok) {
    try {
      const data = artistsRes.data as {
        payload?: {
          total_artist_count?: number;
          artists?: Array<{ artist_name?: string; listen_count?: number; artist_mbid?: string | null }>;
        };
      };
      if (typeof data?.payload?.total_artist_count === "number") {
        totalArtists = data.payload.total_artist_count;
      }
      if (Array.isArray(data?.payload?.artists)) {
        const artistMap = new Map<string, MusicArtist>();
        for (const a of data.payload.artists) {
          const name = (a.artist_name || "").trim();
          if (!name) continue;
          const key = name.toLowerCase();
          const url = a.artist_mbid
            ? `https://musicbrainz.org/artist/${a.artist_mbid}`
            : `https://listenbrainz.org/user/${encodedUser}/`;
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
        topArtists = Array.from(artistMap.values())
          .sort((a, b) => (b.playcount || 0) - (a.playcount || 0))
          .slice(0, 15);
      }
    } catch {}
  }

  if (feedbackRes && feedbackRes.ok) {
    try {
      const data = feedbackRes.data as { total_count?: number; feedback?: ListenBrainzFeedbackItem[] };
      if (typeof data?.total_count === "number") {
        totalLoved = data.total_count;
      } else if (Array.isArray(data?.feedback)) {
        totalLoved = data.feedback.length;
      }

      if (Array.isArray(data?.feedback)) {
        const rawLoved = data.feedback
          .filter((item) => item.track_metadata?.track_name)
          .map((item, idx) => {
            const meta = item.track_metadata || {};
            const mapping = meta.mbid_mapping;
            const recMbid = item.recording_mbid || mapping?.recording_mbid || undefined;
            return {
              id: item.recording_msid || recMbid || `loved-${idx}`,
              name: meta.track_name || "Unknown Track",
              artist: meta.artist_name || "Unknown Artist",
              album: meta.release_name || "",
              imageUrl: resolveCaaCoverUrl(mapping),
              url: buildTrackUrl(recMbid, meta.additional_info?.origin_url, username),
              playedAt: item.created ? formatRelativeTime(item.created) : undefined,
              loved: true,
            } satisfies MusicTrack;
          });

        // Enrich missing artwork for up to 10 loved tracks (cached 24h!)
        let lookupsLeft = 8;
        lovedTracks = await Promise.all(
          rawLoved.map((track) => {
            if (track.imageUrl) return track;
            const allow = lookupsLeft > 0;
            if (allow) lookupsLeft -= 1;
            return enrichTrackArtwork(track, { token, allowNetwork: allow });
          })
        );
      }
    } catch {}
  }

  if (weekRes && weekRes.ok) {
    try {
      const data = weekRes.data as { payload?: { listening_activity?: Array<{ listen_count?: number }> } };
      const activity = data?.payload?.listening_activity;
      if (Array.isArray(activity) && activity.length > 0) {
        listensThisWeek = activity.reduce(
          (sum, item) => sum + (item.listen_count || 0),
          0
        );
      }
    } catch {}
  }

  if (topRecRes && topRecRes.ok) {
    try {
      const data = topRecRes.data as { payload?: { recordings?: ListenBrainzTopRecording[] } };
      const recordings: ListenBrainzTopRecording[] = Array.isArray(data?.payload?.recordings)
        ? data.payload.recordings
        : [];
      if (recordings.length > 0) {
        const mapped = recordings.map((rec, idx) => ({
          id: rec.recording_mbid || `top-${idx}`,
          name: rec.track_name || "Unknown Track",
          artist: rec.artist_name || "Unknown Artist",
          album: rec.release_name || "",
          imageUrl: resolveCaaCoverUrl({
            caa_id: rec.caa_id,
            caa_release_mbid: rec.caa_release_mbid,
            release_mbid: rec.release_mbid,
          }),
          url: rec.recording_mbid
            ? `https://musicbrainz.org/recording/${rec.recording_mbid}`
            : `https://listenbrainz.org/user/${encodedUser}/`,
          playcount: rec.listen_count,
        }));

        topTracks = await Promise.all(
          mapped.map((track, idx) =>
            track.imageUrl
              ? track
              : enrichTrackArtwork(track, { token, allowNetwork: idx < 5 })
          )
        );
        topTrack = topTracks[0];
      }
    } catch {}
  }

  const allCoreOk = Boolean(
    countRes?.ok && artistsRes?.ok && weekRes?.ok && topRecRes?.ok
  );

  return {
    fetchedAt: allCoreOk ? Date.now() : Date.now() - STATS_CACHE_TTL_MS + 15_000,
    totalListens,
    totalArtists,
    totalLoved,
    listensThisWeek,
    topArtists,
    topTrack,
    topTracks,
    lovedTracks,
  };
}

function buildMusicData(
  username: string,
  live: LiveCacheEntry | undefined,
  stats: StatsCacheEntry | undefined
): MusicData {
  const fallback = PORTFOLIO_DATA.hobbies.music;
  const profileUrl = `https://listenbrainz.org/user/${encodeURIComponent(username)}/`;

  return {
    listenbrainzUsername: username,
    listenbrainzProfileUrl: profileUrl,
    lastfmUsername: username,
    lastfmProfileUrl: profileUrl,
    stats: {
      scrobbles: stats?.totalListens ?? fallback?.stats.scrobbles ?? 0,
      artists: stats?.totalArtists ?? fallback?.stats.artists ?? 0,
      lovedTracks: stats?.totalLoved ?? fallback?.stats.lovedTracks ?? 0,
      scrobblesThisWeek: stats?.listensThisWeek ?? fallback?.stats.scrobblesThisWeek ?? 0,
    },
    topTrack: stats?.topTrack ?? fallback?.topTrack,
    topTracks: stats?.topTracks ?? [],
    lovedTracks: stats?.lovedTracks ?? [],
    nowPlaying: live?.nowPlaying ?? null,
    recentTracks: live?.recentTracks ?? fallback?.recentTracks ?? [],
    topArtists: stats?.topArtists ?? fallback?.topArtists ?? [],
    topGenres: fallback?.topGenres || [
      "Bollywood",
      "Indian Indie",
      "Sufi & Acoustic",
      "Romantic",
      "Classic Hindi",
    ],
  };
}

export async function fetchListenBrainzData(
  username: string,
  token?: string
): Promise<MusicData> {
  const cleanUser = username.trim() || "bimbok";
  const cleanToken = (token || "").trim();
  const key = cleanUser.toLowerCase();

  const existingInFlight = state.inFlight.get(key);
  if (existingInFlight) return existingInFlight;

  const task = (async (): Promise<MusicData> => {
    const now = Date.now();
    const cachedLive = state.liveCache.get(key);
    const cachedStats = state.statsCache.get(key);

    const needLive = !cachedLive || now - cachedLive.fetchedAt >= LIVE_CACHE_TTL_MS;
    const needStats = !cachedStats || now - cachedStats.fetchedAt >= STATS_CACHE_TTL_MS;
    const isRateLimited = now < state.rateLimitedUntil;

    if ((!needLive && !needStats) || (isRateLimited && (cachedLive || cachedStats))) {
      return buildMusicData(cleanUser, cachedLive, cachedStats);
    }

    const headers: Record<string, string> = {
      "User-Agent": USER_AGENT,
    };
    if (cleanToken) {
      headers["Authorization"] = `Token ${cleanToken}`;
    }

    const [liveResult, statsResult] = await Promise.all([
      needLive ? fetchLiveTier(cleanUser, headers, cleanToken) : Promise.resolve(null),
      needStats ? fetchStatsTier(cleanUser, headers, cleanToken, cachedStats) : Promise.resolve(null),
    ]);

    const finalLive = liveResult ?? cachedLive;
    const finalStats = statsResult ?? cachedStats;

    if (liveResult) state.liveCache.set(key, liveResult);
    if (statsResult) state.statsCache.set(key, statsResult);

    return buildMusicData(cleanUser, finalLive, finalStats);
  })();

  state.inFlight.set(key, task);
  try {
    return await task;
  } finally {
    state.inFlight.delete(key);
  }
}
