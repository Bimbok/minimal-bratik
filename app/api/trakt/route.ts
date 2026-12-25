import { NextResponse } from "next/server";
import {
  PORTFOLIO_DATA,
  TraktData,
  TraktHistoryItem,
  TraktShowItem,
  TraktMovieItem,
} from "@/lib/portfolio-data";
import { getTraktClientId, getValidTraktAccessToken } from "@/lib/trakt-auth";

export const dynamic = "force-dynamic";

const TRAKT_API_BASE = "https://api.trakt.tv";
const PAGE_LIMIT = 100;
const MAX_PAGES = 10; // Safety cap: up to 1,000 shows/movies
const SERVER_CACHE_TTL_MS = 10_000;

interface ServerCacheEntry {
  key: string;
  timestamp: number;
  data: {
    success: true;
    isLiveSynced: boolean;
    authMode: "oauth" | "public";
    cinema: TraktData;
  };
}

let serverCache: ServerCacheEntry | null = null;

interface TraktImages {
  poster?: string[];
  fanart?: string[];
  screenshot?: string[];
  thumb?: string[];
  avatar?: { full?: string };
}

interface RawTraktStats {
  movies?: { plays?: number; watched?: number; minutes?: number };
  shows?: { watched?: number };
  episodes?: { plays?: number; watched?: number; minutes?: number };
}

interface RawTraktWatchedShow {
  plays?: number;
  last_watched_at?: string;
  total_count?: number;
  show?: {
    title?: string;
    year?: number;
    rating?: number;
    runtime?: number;
    genres?: string[];
    network?: string;
    overview?: string;
    images?: TraktImages;
    ids?: { trakt?: number; slug?: string };
  };
}

interface RawTraktWatchedMovie {
  plays?: number;
  last_watched_at?: string;
  total_count?: number;
  movie?: {
    title?: string;
    year?: number;
    rating?: number;
    runtime?: number;
    genres?: string[];
    overview?: string;
    images?: TraktImages;
    ids?: { trakt?: number; slug?: string };
  };
}

interface RawTraktHistoryEntry {
  id?: number | string;
  watched_at?: string;
  type: "movie" | "episode";
  episode?: {
    title?: string;
    season: number;
    number: number;
    rating?: number;
    overview?: string;
    images?: TraktImages;
    ids?: { trakt?: number };
  };
  show?: {
    title?: string;
    year?: number;
    rating?: number;
    overview?: string;
    genres?: string[];
    images?: TraktImages;
    ids?: { trakt?: number; slug?: string };
  };
  movie?: {
    title?: string;
    year?: number;
    rating?: number;
    overview?: string;
    genres?: string[];
    images?: TraktImages;
    ids?: { trakt?: number; slug?: string };
  };
}

function normalizeImageUrl(raw?: string): string | undefined {
  if (!raw || typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) return trimmed;
  return `https://${trimmed.replace(/^\/+/, "")}`;
}

function resolveMediaPoster(
  kind: "shows" | "movies",
  traktId?: number,
  images?: TraktImages
): string | undefined {
  const fromPayload = normalizeImageUrl(images?.poster?.[0]);
  if (fromPayload) return fromPayload;
  if (traktId) return `https://media.trakt.tv/${kind}/${traktId}/medium/poster.webp`;
  return undefined;
}

function resolveMediaFanart(
  kind: "shows" | "movies",
  traktId?: number,
  images?: TraktImages
): string | undefined {
  const fromPayload = normalizeImageUrl(images?.fanart?.[0] || images?.thumb?.[0]);
  if (fromPayload) return fromPayload;
  if (traktId) return `https://media.trakt.tv/${kind}/${traktId}/medium/fanart.webp`;
  return undefined;
}

function formatWatchedAt(iso?: string): string {
  if (!iso) return "Recently";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function buildHeaders(clientId: string, accessToken: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "trakt-api-version": "2",
    "trakt-api-key": clientId,
    "User-Agent": "BratikPortfolio/2.0 (Next.js)",
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  return headers;
}

async function fetchAllTraktPages<T>(
  baseUrl: string,
  headers: Record<string, string>,
  signal: AbortSignal
): Promise<{ items: T[]; totalCountHeader: number | null; gotUnauthorized: boolean }> {
  const items: T[] = [];
  let totalCountHeader: number | null = null;
  const gotUnauthorized = false;

  const sep = baseUrl.includes("?") ? "&" : "?";
  const firstRes = await fetch(`${baseUrl}${sep}limit=${PAGE_LIMIT}&page=1`, {
    headers,
    signal,
    cache: "no-store",
  });

  if (firstRes.status === 401) {
    return { items: [], totalCountHeader: null, gotUnauthorized: true };
  }
  if (!firstRes.ok) {
    return { items: [], totalCountHeader: null, gotUnauthorized: false };
  }

  const headerCount = firstRes.headers.get("x-pagination-item-count");
  if (headerCount) {
    const parsed = parseInt(headerCount, 10);
    if (Number.isFinite(parsed)) totalCountHeader = parsed;
  }

  const firstPageData = (await firstRes.json()) as unknown;
  if (Array.isArray(firstPageData)) {
    items.push(...(firstPageData as T[]));
  }

  const pageCountHeader = firstRes.headers.get("x-pagination-page-count");
  const totalPages = pageCountHeader
    ? Math.min(Math.max(parseInt(pageCountHeader, 10) || 1, 1), MAX_PAGES)
    : 1;

  if (totalPages > 1) {
    const pageRequests: Promise<Response>[] = [];
    for (let page = 2; page <= totalPages; page++) {
      pageRequests.push(
        fetch(`${baseUrl}${sep}limit=${PAGE_LIMIT}&page=${page}`, {
          headers,
          signal,
          cache: "no-store",
        })
      );
    }
    const pageResults = await Promise.allSettled(pageRequests);
    for (const result of pageResults) {
      if (result.status === "fulfilled" && result.value.ok) {
        const pageJson = (await result.value.json()) as unknown;
        if (Array.isArray(pageJson)) {
          items.push(...(pageJson as T[]));
        }
      }
    }
  }

  return { items, totalCountHeader, gotUnauthorized };
}

async function fetchTraktSnapshot(
  username: string,
  clientId: string,
  accessToken: string | null
): Promise<{
  gotUnauthorized: boolean;
  gotRateLimited: boolean;
  cinema: TraktData;
}> {
  const headers = buildHeaders(clientId, accessToken);
  const encodedUser = encodeURIComponent(username);
  // Prefer /users/me when OAuth-authenticated and username matches env/default
  const targetUser = accessToken && !username ? "me" : encodedUser;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);

  try {
    const [watchingRes, statsRes, showsPage, moviesPage, historyRes, userRes] =
      await Promise.allSettled([
        fetch(`${TRAKT_API_BASE}/users/${targetUser}/watching`, {
          headers,
          signal: controller.signal,
          cache: "no-store",
        }),
        fetch(`${TRAKT_API_BASE}/users/${targetUser}/stats`, {
          headers,
          signal: controller.signal,
          cache: "no-store",
        }),
        fetchAllTraktPages<RawTraktWatchedShow>(
          `${TRAKT_API_BASE}/users/${targetUser}/watched/shows?extended=full,images`,
          headers,
          controller.signal
        ),
        fetchAllTraktPages<RawTraktWatchedMovie>(
          `${TRAKT_API_BASE}/users/${targetUser}/watched/movies?extended=full,images`,
          headers,
          controller.signal
        ),
        fetch(`${TRAKT_API_BASE}/users/${targetUser}/history?extended=full,images&limit=50`, {
          headers,
          signal: controller.signal,
          cache: "no-store",
        }),
        fetch(`${TRAKT_API_BASE}/users/${targetUser}?extended=full`, {
          headers,
          signal: controller.signal,
          next: { revalidate: 3600 },
        }),
      ]);

    const gotUnauthorized =
      (watchingRes.status === "fulfilled" && watchingRes.value.status === 401) ||
      (statsRes.status === "fulfilled" && statsRes.value.status === 401) ||
      (showsPage.status === "fulfilled" && showsPage.value.gotUnauthorized) ||
      (moviesPage.status === "fulfilled" && moviesPage.value.gotUnauthorized) ||
      (historyRes.status === "fulfilled" && historyRes.value.status === 401);

    const gotRateLimited =
      (watchingRes.status === "fulfilled" && watchingRes.value.status === 429) ||
      (statsRes.status === "fulfilled" && statsRes.value.status === 429) ||
      (historyRes.status === "fulfilled" && historyRes.value.status === 429);

    const fallback = PORTFOLIO_DATA.hobbies.cinema;
    let avatarUrl = fallback?.avatarUrl || "";
    if (userRes.status === "fulfilled" && userRes.value.ok) {
      const userData = await userRes.value.json();
      const avatar = normalizeImageUrl(userData?.images?.avatar?.full);
      if (avatar) avatarUrl = avatar;
    }

    // 1. Live Watching (200 = playing, 204 = idle)
    let nowWatching: TraktHistoryItem | null = null;
    if (watchingRes.status === "fulfilled" && watchingRes.value.status === 200) {
      const liveData = await watchingRes.value.json();
      if (liveData?.type === "episode" && liveData?.episode && liveData?.show) {
        const ep = liveData.episode;
        const sh = liveData.show;
        const posterImg = resolveMediaPoster("shows", sh.ids?.trakt, sh.images);
        nowWatching = {
          id: ep.ids?.trakt || `${sh.title}-${ep.season}-${ep.number}`,
          type: "episode",
          title: ep.title || `Episode ${ep.number}`,
          showTitle: sh.title,
          season: ep.season,
          number: ep.number,
          year: sh.year,
          rating: ep.rating ? Math.round(ep.rating * 10) / 10 : undefined,
          posterUrl: posterImg,
          screenshotUrl: normalizeImageUrl(ep.images?.screenshot?.[0]) || posterImg,
          watchedAt: "Watching Now",
          overview: ep.overview || sh.overview,
          url: `https://trakt.tv/shows/${sh.ids?.slug || "show"}/seasons/${ep.season}/episodes/${ep.number}`,
        };
      } else if (liveData?.type === "movie" && liveData?.movie) {
        const mv = liveData.movie;
        const posterImg = resolveMediaPoster("movies", mv.ids?.trakt, mv.images);
        nowWatching = {
          id: mv.ids?.trakt || mv.title,
          type: "movie",
          title: mv.title,
          year: mv.year,
          rating: mv.rating ? Math.round(mv.rating * 10) / 10 : undefined,
          posterUrl: posterImg,
          screenshotUrl: posterImg,
          watchedAt: "Watching Now",
          overview: mv.overview,
          url: `https://trakt.tv/movies/${mv.ids?.slug || "movie"}`,
        };
      }
    }

    // 2. Authoritative /stats (returns real counts when OAuth-authenticated; all 0s for unauthenticated public calls)
    let statsFromApi: RawTraktStats | null = null;
    if (statsRes.status === "fulfilled" && statsRes.value.ok) {
      statsFromApi = (await statsRes.value.json()) as RawTraktStats;
    }
    const apiMoviesCount = statsFromApi?.movies?.watched || 0;
    const apiShowsCount = statsFromApi?.shows?.watched || 0;
    const apiEpisodesCount = statsFromApi?.episodes?.watched || 0;
    const apiTotalMinutes =
      (statsFromApi?.movies?.minutes || 0) + (statsFromApi?.episodes?.minutes || 0);

    // 3. Watched Shows (sorted newest watched first)
    let showsList: TraktShowItem[] = [];
    let derivedShowsEpisodes = 0;
    let derivedMinutes = 0;
    let rawShowsTotalCount: number | null = null;

    if (showsPage.status === "fulfilled" && showsPage.value.items.length > 0) {
      const rawShows = [...showsPage.value.items].sort((a, b) => {
        const ta = a.last_watched_at ? Date.parse(a.last_watched_at) : 0;
        const tb = b.last_watched_at ? Date.parse(b.last_watched_at) : 0;
        return tb - ta;
      });
      rawShowsTotalCount =
        typeof rawShows[0]?.total_count === "number"
          ? rawShows[0].total_count
          : showsPage.value.totalCountHeader;

      showsList = rawShows.map((s) => {
        const sh = s.show;
        const plays = s.plays || 0;
        derivedShowsEpisodes += plays;
        derivedMinutes += (sh?.runtime || 45) * plays;

        return {
          id: sh?.ids?.trakt || sh?.title || "trakt-show",
          title: sh?.title || "Unknown Show",
          year: sh?.year,
          plays,
          rating: sh?.rating ? Math.round(sh.rating * 10) / 10 : undefined,
          posterUrl: resolveMediaPoster("shows", sh?.ids?.trakt, sh?.images),
          fanartUrl: resolveMediaFanart("shows", sh?.ids?.trakt, sh?.images),
          genres: sh?.genres || [],
          network: sh?.network || undefined,
          url: sh?.ids?.slug ? `https://trakt.tv/shows/${sh.ids.slug}` : undefined,
        };
      });
    }

    // 4. Watched Movies (sorted newest watched first; reads exact total_count metadata from Trakt!)
    let moviesList: TraktMovieItem[] = [];
    let rawMoviesTotalCount: number | null = null;

    if (moviesPage.status === "fulfilled" && moviesPage.value.items.length > 0) {
      const rawMovies = [...moviesPage.value.items].sort((a, b) => {
        const ta = a.last_watched_at ? Date.parse(a.last_watched_at) : 0;
        const tb = b.last_watched_at ? Date.parse(b.last_watched_at) : 0;
        return tb - ta;
      });
      rawMoviesTotalCount =
        typeof rawMovies[0]?.total_count === "number"
          ? rawMovies[0].total_count
          : moviesPage.value.totalCountHeader;

      moviesList = rawMovies.map((m) => {
        const mv = m.movie;
        derivedMinutes += (mv?.runtime || 110) * (m.plays || 1);

        return {
          id: mv?.ids?.trakt || mv?.title || "trakt-movie",
          title: mv?.title || "Unknown Movie",
          year: mv?.year,
          rating: mv?.rating ? Math.round(mv.rating * 10) / 10 : undefined,
          posterUrl: resolveMediaPoster("movies", mv?.ids?.trakt, mv?.images),
          genres: mv?.genres || [],
          url: mv?.ids?.slug ? `https://trakt.tv/movies/${mv.ids.slug}` : undefined,
        };
      });
    }

    // 5. Recent History (sorted newest first)
    let recentHistory: TraktHistoryItem[] = fallback?.recentHistory || [];
    if (historyRes.status === "fulfilled" && historyRes.value.ok) {
      const historyData = (await historyRes.value.json()) as unknown;
      if (Array.isArray(historyData) && historyData.length > 0) {
        recentHistory = (historyData as RawTraktHistoryEntry[]).map((item) => {
          if (item.type === "episode" && item.episode && item.show) {
            const ep = item.episode;
            const sh = item.show;
            const posterImg = resolveMediaPoster("shows", sh.ids?.trakt, sh.images);
            const screenshotImg =
              normalizeImageUrl(ep.images?.screenshot?.[0]) || posterImg;

            return {
              id: item.id || ep.ids?.trakt || `${sh.title}-${ep.season}-${ep.number}`,
              type: "episode",
              title: ep.title || `Episode ${ep.number}`,
              showTitle: sh.title,
              season: ep.season,
              number: ep.number,
              year: sh.year,
              rating: ep.rating
                ? Math.round(ep.rating * 10) / 10
                : sh.rating
                ? Math.round(sh.rating * 10) / 10
                : undefined,
              posterUrl: posterImg,
              screenshotUrl: screenshotImg,
              watchedAt: formatWatchedAt(item.watched_at),
              overview: ep.overview || sh.overview,
              genres: sh.genres || [],
              url: `https://trakt.tv/shows/${sh.ids?.slug || "show"}/seasons/${ep.season}/episodes/${ep.number}`,
            };
          }

          if (item.type === "movie" && item.movie) {
            const mv = item.movie;
            const posterImg = resolveMediaPoster("movies", mv.ids?.trakt, mv.images);
            return {
              id: item.id || mv.ids?.trakt || `${mv.title}-${mv.year}`,
              type: "movie",
              title: mv.title || "Unknown Movie",
              year: mv.year,
              rating: mv.rating ? Math.round(mv.rating * 10) / 10 : undefined,
              posterUrl: posterImg,
              screenshotUrl: posterImg,
              watchedAt: formatWatchedAt(item.watched_at),
              overview: mv.overview,
              genres: mv.genres || [],
              url: `https://trakt.tv/movies/${mv.ids?.slug || "movie"}`,
            };
          }

          return {
            id: item.id || "history-item",
            type: "episode",
            title: "Watched Entry",
            watchedAt: formatWatchedAt(item.watched_at),
          };
        });
      }
    }

    // 6. Accurate Stats Resolution (ZERO double-counting!)
    // Priority: /stats (OAuth) > exact total_count metadata > fetched list length > fallback snapshot
    const moviesWatched =
      apiMoviesCount > 0
        ? apiMoviesCount
        : Math.max(
            rawMoviesTotalCount || 0,
            moviesList.length,
            !accessToken ? fallback?.stats.moviesWatched || 0 : 0
          );

    const showsWatched =
      apiShowsCount > 0
        ? apiShowsCount
        : Math.max(
            rawShowsTotalCount || 0,
            showsList.length,
            !accessToken ? fallback?.stats.showsWatched || 0 : 0
          );

    const episodesWatched =
      apiEpisodesCount > 0
        ? apiEpisodesCount
        : accessToken
        ? derivedShowsEpisodes
        : Math.max(derivedShowsEpisodes, fallback?.stats.episodesWatched || 0);

    const totalHours =
      apiTotalMinutes > 0
        ? Math.round(apiTotalMinutes / 60)
        : accessToken
        ? Math.round(derivedMinutes / 60)
        : Math.max(Math.round(derivedMinutes / 60), fallback?.stats.totalHours || 0);

    // 7. Featured spotlight = most recently watched show
    const featuredShow = showsList[0];
    const featured = featuredShow
      ? {
          title: featuredShow.title,
          year: featuredShow.year || 2021,
          posterUrl: featuredShow.posterUrl || fallback?.featured?.posterUrl || "",
          bannerUrl: featuredShow.fanartUrl || fallback?.featured?.bannerUrl,
          rating: featuredShow.rating || 8.0,
          genres:
            featuredShow.genres && featuredShow.genres.length > 0
              ? featuredShow.genres
              : ["Drama"],
          overview: `Watched ${featuredShow.plays} episode${featuredShow.plays === 1 ? "" : "s"} of ${featuredShow.title} on Trakt.`,
          url:
            featuredShow.url ||
            `https://trakt.tv/shows/${encodeURIComponent(featuredShow.title)}`,
        }
      : fallback?.featured;

    return {
      gotUnauthorized,
      gotRateLimited,
      cinema: {
        traktUsername: username,
        traktProfileUrl: `https://trakt.tv/users/${encodedUser}`,
        avatarUrl,
        stats: {
          moviesWatched,
          episodesWatched,
          showsWatched,
          totalHours,
        },
        nowWatching,
        featured,
        recentHistory,
        shows: showsList,
        movies: moviesList,
      },
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get("refresh") === "true";
  const username = (
    searchParams.get("username") ||
    process.env.TRAKT_USERNAME ||
    PORTFOLIO_DATA.hobbies.cinema?.traktUsername ||
    "bimbok"
  ).trim();

  const cacheHeader = forceRefresh
    ? "no-store"
    : "public, s-maxage=60, stale-while-revalidate=180";

  const clientId = getTraktClientId();
  if (!clientId) {
    return NextResponse.json(
      {
        success: true,
        isLiveSynced: false,
        authMode: "public",
        cinema: PORTFOLIO_DATA.hobbies.cinema,
      },
      { headers: { "Cache-Control": cacheHeader } }
    );
  }

  try {
    let accessToken = await getValidTraktAccessToken(false);
    const cacheKey = `${username}:${accessToken ? "oauth" : "public"}`;

    if (
      !forceRefresh &&
      serverCache &&
      serverCache.key === cacheKey &&
      Date.now() - serverCache.timestamp < SERVER_CACHE_TTL_MS
    ) {
      return NextResponse.json(serverCache.data, {
        headers: { "Cache-Control": cacheHeader },
      });
    }

    let snapshot = await fetchTraktSnapshot(username, clientId, accessToken);

    // If OAuth token was rejected with 401, attempt a single refresh & retry
    if (snapshot.gotUnauthorized && accessToken) {
      accessToken = await getValidTraktAccessToken(true);
      if (accessToken) {
        snapshot = await fetchTraktSnapshot(username, clientId, accessToken);
      } else {
        // Fall back to public mode if refresh token is revoked/expired
        snapshot = await fetchTraktSnapshot(username, clientId, null);
      }
    }

    // If rate-limited, return stale server cache if available
    if (snapshot.gotRateLimited && serverCache) {
      return NextResponse.json(serverCache.data, {
        headers: { "Cache-Control": cacheHeader },
      });
    }

    const payload: ServerCacheEntry["data"] = {
      success: true,
      isLiveSynced: true,
      authMode: accessToken ? "oauth" : "public",
      cinema: snapshot.cinema,
    };

    serverCache = {
      key: `${username}:${payload.authMode}`,
      timestamp: Date.now(),
      data: payload,
    };

    return NextResponse.json(payload, {
      headers: { "Cache-Control": cacheHeader },
    });
  } catch (error) {
    console.error("[api/trakt] Error:", error);
    if (serverCache) {
      return NextResponse.json(serverCache.data, {
        headers: { "Cache-Control": "no-store" },
      });
    }
    return NextResponse.json(
      {
        success: true,
        isLiveSynced: false,
        authMode: "public",
        cinema: PORTFOLIO_DATA.hobbies.cinema,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
