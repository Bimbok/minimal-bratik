"use client";

import React, { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "../lib/portfolio-data";
import { Code2, Disc, ExternalLink, Radio } from "lucide-react";
import { DiscordDockSkeleton } from "./ui";

interface SpotifyData {
  track_id: string;
  timestamps?: {
    start: number;
    end: number;
  };
  song: string;
  artist: string;
  album_art_url: string;
  album: string;
}

interface ActivityItem {
  id: string;
  name: string;
  type: number; // 0: Game/Coding, 1: Streaming, 2: Listening, 3: Watching, 4: Custom Status
  state?: string;
  details?: string;
  application_id?: string;
  emoji?: {
    name?: string;
    id?: string;
    animated?: boolean;
  };
  timestamps?: {
    start?: number;
    end?: number;
  };
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
}

interface LanyardResponse {
  data?: {
    listening_to_spotify?: boolean;
    spotify?: SpotifyData;
    discord_status?: "online" | "idle" | "dnd" | "offline";
    activities?: ActivityItem[];
    discord_user?: {
      username: string;
      id: string;
      avatar: string;
    };
  };
  error?: {
    code?: string;
    message?: string;
  };
  success?: boolean;
}

export interface DiscordActivityWidgetProps {
  onVisibilityChange?: (visible: boolean) => void;
  onCustomStatusChange?: (status: string | null) => void;
}

const formatDurationMs = (ms: number): string => {
  const totalSec = Math.floor(Math.max(0, ms) / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${hrs}:${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

const getActivityKind = (act: ActivityItem) => {
  const name = act.name.toLowerCase();
  const isListening =
    act.type === 2 ||
    name.includes("archivetune") ||
    name.includes("lastwave") ||
    name.includes("music");
  const isWatching =
    act.type === 3 ||
    name.includes("crunchyroll") ||
    name.includes("cranchiroll") ||
    (name.includes("youtube") && !name.includes("music"));
  return { isListening, isWatching };
};

interface ActivityStatusBadgeProps {
  isListening: boolean;
  isWatching: boolean;
  appIconUrl?: string | null;
  appName?: string;
}

const ActivityStatusBadge: React.FC<ActivityStatusBadgeProps> = ({
  isListening,
  isWatching,
  appIconUrl,
  appName,
}) => (
  <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded bg-neutral-900/90 border border-neutral-800/80 text-[9px] leading-none font-mono tracking-wider text-neutral-300 shrink-0">
    {appIconUrl && (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={appIconUrl}
        alt={appName || "Activity"}
        title={appName}
        className="w-3 h-3 object-contain shrink-0"
      />
    )}
    {isListening ? (
      <>
        <span className="flex items-center gap-0.5 h-2" aria-hidden="true">
          <span className="w-0.5 h-full bg-sky-400 rounded-full animate-pulse" />
          <span className="w-0.5 h-2/3 bg-sky-400 rounded-full animate-pulse [animation-delay:200ms]" />
          <span className="w-0.5 h-4/5 bg-sky-400 rounded-full animate-pulse [animation-delay:400ms]" />
        </span>
        <span>LISTENING</span>
      </>
    ) : isWatching ? (
      <>
        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" aria-hidden="true" />
        <span>WATCHING</span>
      </>
    ) : (
      <span>ACTIVE</span>
    )}
  </span>
);

const DurationDisplay: React.FC<{
  elapsed: string;
  total: string;
  size?: "sm" | "xs";
}> = ({ elapsed, total, size = "sm" }) => (
  <span
    className={`font-mono tabular-nums whitespace-nowrap leading-none shrink-0 ${
      size === "sm" ? "text-[11px]" : "text-[10px]"
    }`}
  >
    <span className="text-neutral-200">{elapsed}</span>
    <span className="text-neutral-400"> / {total}</span>
  </span>
);

export const DiscordActivityWidget: React.FC<DiscordActivityWidgetProps> = ({
  onVisibilityChange,
  onCustomStatusChange,
}) => {
  const [lanyardData, setLanyardData] = useState<
    LanyardResponse["data"] | null
  >(null);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
  const [expectActiveFromCache, setExpectActiveFromCache] = useState<boolean>(false);
  const [isNotMonitored, setIsNotMonitored] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [elapsedStr, setElapsedStr] = useState<string>("0:00");
  const [durationStr, setDurationStr] = useState<string>("0:00");
  const [nowTimestamp, setNowTimestamp] = useState<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNowTimestamp(Date.now());
    }, 0);
    const interval = setInterval(() => {
      if (!document.hidden) setNowTimestamp(Date.now());
    }, 1000);
    const handleVisibility = () => {
      if (!document.hidden) setNowTimestamp(Date.now());
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const discordUsername = PORTFOLIO_DATA.profile.discordUsername || "bimbokmkj";
  const discordUserId =
    PORTFOLIO_DATA.profile.discordUserId || "1282246489430818827";

  useEffect(() => {
    let isMounted = true;

    try {
      if (sessionStorage.getItem("bimbok_discord_active") === "1") {
        requestAnimationFrame(() => {
          if (isMounted) setExpectActiveFromCache(true);
        });
      }
    } catch {
      // Ignore storage errors
    }

    const fetchLanyardStatus = async (isInitial = false) => {
      if (!isInitial && typeof document !== "undefined" && document.visibilityState !== "visible") {
        return;
      }

      try {
        let res = await fetch(
          `https://api.lanyard.rest/v1/users/${discordUserId}`,
        );
        if (!res.ok) {
          res = await fetch(
            `https://api.lanyard.rest/v1/users/${discordUsername}`,
          );
        }

        const data: LanyardResponse = await res.json();

        if (isMounted) {
          if (data.error?.code === "user_not_monitored") {
            setIsNotMonitored(true);
            setLanyardData(null);
          } else if (data.success && data.data) {
            setIsNotMonitored(false);
            setLanyardData(data.data);
          }
        }
      } catch {
        // Ignore network errors silently
      } finally {
        if (isMounted) setIsInitialLoading(false);
      }
    };

    fetchLanyardStatus(true);
    const interval = setInterval(() => fetchLanyardStatus(false), 30_000);
    const handleVisibility = () => {
      if (!document.hidden) fetchLanyardStatus(false);
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      isMounted = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [discordUserId, discordUsername]);

  // Real-time track progress timer for Spotify
  useEffect(() => {
    if (!lanyardData?.listening_to_spotify || !lanyardData?.spotify?.timestamps)
      return;

    const updateProgress = () => {
      const { start, end } = lanyardData.spotify!.timestamps!;
      if (!start || !end) return;

      const now = Date.now();
      const total = end - start;
      const current = now - start;

      const pct = Math.min(100, Math.max(0, (current / total) * 100));
      setProgress(pct);

      const elSec = Math.floor(current / 1000);
      const durSec = Math.floor(total / 1000);

      const formatTime = (sec: number) => {
        const m = Math.floor(Math.max(0, sec) / 60);
        const s = Math.floor(Math.max(0, sec) % 60);
        return `${m}:${s < 10 ? "0" : ""}${s}`;
      };

      setElapsedStr(formatTime(elSec));
      setDurationStr(formatTime(durSec));
    };

    updateProgress();
    const timer = setInterval(() => {
      if (!document.hidden) updateProgress();
    }, 1000);
    const handleVisibility = () => {
      if (!document.hidden) updateProgress();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [lanyardData]);

  // Helper to map application brand icon
  const getAppIconUrl = (act: ActivityItem): string | null => {
    const name = act.name.toLowerCase();

    if (name.includes("lastwave") || name.includes("last wave")) {
      return "/lastwave.svg";
    }
    if (name.includes("crunchyroll") || name.includes("cranchiroll")) {
      return "/crunchyroll.svg";
    }
    if (
      name.includes("youtube music") ||
      name.includes("yt music") ||
      name.includes("youtubemusic")
    ) {
      return "https://upload.wikimedia.org/wikipedia/commons/6/6a/Youtube_Music_icon.svg";
    }
    if (name.includes("youtube") || name.includes("yt")) {
      return "/youtube.svg";
    }
    if (name.includes("zed")) {
      return "/zed.svg";
    }
    if (name.includes("cursor")) {
      return "/cursor.svg";
    }
    if (
      name.includes("android studio") ||
      name.includes("androidstudio") ||
      name.includes("android")
    ) {
      return "https://skillicons.dev/icons?i=androidstudio&theme=dark";
    }
    if (name.includes("archivetune") || name.includes("archive tune")) {
      return "/archivetune.svg";
    }
    if (name.includes("neovim") || name.includes("nvim")) {
      return "/neovim.svg";
    }
    if (name.includes("vim")) {
      return "https://skillicons.dev/icons?i=vim&theme=dark";
    }
    if (name.includes("obsidian")) {
      return "https://skillicons.dev/icons?i=obsidian&theme=dark";
    }
    if (
      name.includes("visual studio code") ||
      name.includes("vscode") ||
      name.includes("code")
    ) {
      return "https://skillicons.dev/icons?i=vscode&theme=dark";
    }
    if (name.includes("arch") || name.includes("linux")) {
      return "https://skillicons.dev/icons?i=arch&theme=dark";
    }
    if (name.includes("github")) {
      return "https://skillicons.dev/icons?i=github&theme=dark";
    }
    return null;
  };

  // Helper to safely resolve Discord RPC assets via our own caching proxy
  const resolveDiscordAssetUrl = (img?: string, appId?: string): string | null => {
    if (!img) return null;

    if (img.startsWith("mp:external/")) {
      return `/api/discord-image?url=${encodeURIComponent(img)}`;
    }
    if (img.startsWith("https://") || img.startsWith("http://")) {
      return `/api/discord-image?url=${encodeURIComponent(img)}`;
    }
    if (appId) {
      return `https://cdn.discordapp.com/app-assets/${appId}/${img}.png`;
    }
    return null;
  };

  // Helper to resolve track / video / media artwork thumbnail
  const getActivityThumbnailUrl = (act: ActivityItem): string | null => {
    // Check Discord RPC dynamic large image first (e.g. song cover art, video thumbnail)
    const dynamicImg = resolveDiscordAssetUrl(act.assets?.large_image, act.application_id);
    if (dynamicImg) return dynamicImg;

    // Fallback to app brand icon
    return getAppIconUrl(act);
  };

  // Helper to resolve small corner badge (e.g. play icon, Neovim icon over Lua, or app logo)
  const getSmallBadgeUrl = (act: ActivityItem): string | null => {
    const dynamicSmall = resolveDiscordAssetUrl(act.assets?.small_image, act.application_id);
    if (dynamicSmall) return dynamicSmall;

    const appIcon = getAppIconUrl(act);
    const thumb = getActivityThumbnailUrl(act);
    if (appIcon && thumb && appIcon !== thumb) {
      return appIcon;
    }
    return null;
  };

  // Extract custom status text (type 4) for the avatar thought bubble
  const customStatus = lanyardData?.activities?.find((act) => act.type === 4);
  const customStatusState = customStatus?.state?.trim() || null;
  const customStatusEmoji =
    customStatus?.emoji && !customStatus.emoji.id
      ? customStatus.emoji.name || null
      : null;
  const customStatusText = customStatusState
    ? customStatusEmoji
      ? `${customStatusEmoji} ${customStatusState}`
      : customStatusState
    : customStatusEmoji;

  useEffect(() => {
    onCustomStatusChange?.(customStatusText);
  }, [customStatusText, onCustomStatusChange]);

  // Notify parent HeroSection whether an actual app/media activity should show the dock
  // (Custom status alone renders as the avatar bubble and does NOT open this box)
  const hasRealPresence = (() => {
    if (isNotMonitored) return true;
    if (!lanyardData) return false;
    if (lanyardData.listening_to_spotify && lanyardData.spotify) return true;
    return Boolean(
      lanyardData.activities?.some(
        (act) =>
          (act.type === 0 || act.type === 1 || act.type === 2 || act.type === 3) &&
          act.name.toLowerCase() !== "spotify" &&
          (act.details || act.state || act.assets?.large_image),
      ),
    );
  })();

  const showSkeletonDock = isInitialLoading && expectActiveFromCache && !hasRealPresence;
  const hasVisiblePresence = hasRealPresence || showSkeletonDock;

  useEffect(() => {
    if (!isInitialLoading) {
      try {
        sessionStorage.setItem("bimbok_discord_active", hasRealPresence ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
    }
  }, [isInitialLoading, hasRealPresence]);

  useEffect(() => {
    onVisibilityChange?.(hasVisiblePresence);
  }, [hasVisiblePresence, onVisibilityChange]);

  if (showSkeletonDock) {
    return <DiscordDockSkeleton />;
  }

  // If Lanyard is not monitored yet, render notice
  if (isNotMonitored) {
    return (
      <div className="rounded-2xl bg-[#0d0e11] border border-neutral-800 p-4 sm:p-5 shadow-2xl font-mono space-y-3">
        <div className="flex items-center justify-between text-xs border-b border-neutral-800 pb-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Discord Presence Setup Required</span>
          </div>
          <span className="text-[10px] text-neutral-400">
            @{discordUsername}
          </span>
        </div>
        <p className="text-xs text-neutral-300 font-sans">
          To show your live Discord activity (Neovim, Cursor, Android Studio,
          ArchiveTune, LastWave, YouTube, Crunchyroll, Spotify, Games & Status)
          on your portfolio, join the Lanyard Discord server once:
        </p>
        <div className="pt-1">
          <a
            href="https://discord.gg/lanyard"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white text-black font-extrabold text-xs hover:bg-neutral-200 transition-all shadow-md"
          >
            <span>Join Lanyard Discord Server (1-Click)</span>
            <ExternalLink className="w-3.5 h-3.5 text-black" />
          </a>
        </div>
      </div>
    );
  }

  // Filter activities: include type 0, 1, 2, 3 excluding Spotify (handled in dedicated player)
  const rawActivities =
    lanyardData?.activities?.filter(
      (act) =>
        (act.type === 0 ||
          act.type === 1 ||
          act.type === 2 ||
          act.type === 3) &&
        act.name.toLowerCase() !== "spotify",
    ) || [];

  // Deduplicate activities by application_id and name, prioritizing richer activities (with details/assets/timestamps)
  const activityMap = new Map<string, ActivityItem>();
  for (const act of rawActivities) {
    const key = (act.application_id || act.name).toLowerCase();
    const existing = activityMap.get(key);

    if (!existing) {
      activityMap.set(key, act);
    } else {
      const existingScore =
        (existing.details ? 3 : 0) +
        (existing.assets?.large_image ? 3 : 0) +
        (existing.state ? 2 : 0) +
        (existing.type === 3 || existing.type === 2 ? 1 : 0);
      const currentScore =
        (act.details ? 3 : 0) +
        (act.assets?.large_image ? 3 : 0) +
        (act.state ? 2 : 0) +
        (act.type === 3 || act.type === 2 ? 1 : 0);
      if (currentScore > existingScore) {
        activityMap.set(key, act);
      }
    }
  }

  // Drop empty stub activities that have no details, state, or assets
  const activeAppActivities = Array.from(activityMap.values()).filter(
    (act) => act.details || act.state || act.assets?.large_image,
  );

  const isListeningSpotify =
    lanyardData?.listening_to_spotify && lanyardData?.spotify;

  // RULE: Only show the presence dock when an app/media activity is running!
  if (!isListeningSpotify && activeAppActivities.length === 0) {
    return null;
  }

  const totalActiveRows =
    activeAppActivities.length + (isListeningSpotify && lanyardData.spotify ? 1 : 0);
  const isSingleRow = totalActiveRows === 1;

  // Promote the status badge into the top meta strip when only one activity is active
  const singleRowBadge = (() => {
    if (!isSingleRow) return null;
    if (activeAppActivities.length === 1) {
      const act = activeAppActivities[0];
      const { isListening, isWatching } = getActivityKind(act);
      return (
        <ActivityStatusBadge
          isListening={isListening}
          isWatching={isWatching}
          appIconUrl={getAppIconUrl(act)}
          appName={act.name}
        />
      );
    }
    if (isListeningSpotify && lanyardData.spotify) {
      return (
        <ActivityStatusBadge
          isListening
          isWatching={false}
          appIconUrl="https://skillicons.dev/icons?i=spotify&theme=dark"
          appName="Spotify"
        />
      );
    }
    return null;
  })();

  return (
    <div className="rounded-xl bg-[#0b0c10]/95 border border-neutral-700/55 overflow-hidden group relative flex flex-col h-full max-h-[168px] lg:max-h-none shadow-inner">
      {/* Subtle Top Meta Strip (pinned) */}
      <div className="px-3 py-1.5 flex items-center justify-between gap-2 border-b border-neutral-700/45 bg-[#171a20]/90 text-[10px] font-mono shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://skillicons.dev/icons?i=discord&theme=dark"
            alt="Discord Logo"
            className="w-3.5 h-3.5 object-contain shrink-0"
          />
          <span className="text-neutral-300 font-semibold truncate">
            @{discordUsername}
          </span>
          <span className="text-neutral-400 capitalize shrink-0">
            • {lanyardData?.discord_status || "online"}
          </span>
        </div>

        {singleRowBadge && (
          <div className="flex items-center gap-1.5 min-w-0 shrink-0">
            {singleRowBadge}
          </div>
        )}
      </div>

      {/* Activities List (scrollable when multiple activities are active) */}
      <div
        data-lenis-prevent
        className="divide-y divide-neutral-800/60 flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col"
      >
        {activeAppActivities.map((act) => {
          const appIconUrl = getAppIconUrl(act);
          const thumbnailUrl = getActivityThumbnailUrl(act);
          const smallBadgeUrl = getSmallBadgeUrl(act);
          const { isListening, isWatching } = getActivityKind(act);

          let activityProgress: number | null = null;
          let activityElapsed: string | null = null;
          let activityTotal: string | null = null;
          if (act.timestamps?.start && act.timestamps?.end) {
            const total = act.timestamps.end - act.timestamps.start;
            const current = Math.max(0, nowTimestamp - act.timestamps.start);
            activityProgress = Math.min(
              100,
              Math.max(0, (current / total) * 100),
            );
            activityElapsed = formatDurationMs(current);
            activityTotal = formatDurationMs(total);
          }

          return (
            <div
              key={act.id || act.name}
              className={`relative hover:bg-neutral-900/40 transition-colors shrink-0 ${
                isSingleRow ? "flex-1 flex flex-col justify-between" : ""
              }`}
            >
              <div className="px-3 py-2 flex items-center gap-3 my-auto">
                {/* Compact Thumbnail with Corner Badge */}
                <div
                  className={`relative rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 shrink-0 p-0.5 flex items-center justify-center ${
                    isSingleRow ? "w-11 h-11" : "w-10 h-10"
                  }`}
                >
                  {thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumbnailUrl}
                      alt={act.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-md"
                      onError={(e) => {
                        if (appIconUrl && e.currentTarget.src !== appIconUrl) {
                          e.currentTarget.src = appIconUrl;
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full rounded-md bg-neutral-900 flex items-center justify-center text-white">
                      {isListening ? (
                        <Disc className="w-4 h-4 text-white animate-spin" />
                      ) : (
                        <Code2 className="w-4 h-4 text-white" />
                      )}
                    </div>
                  )}

                  {smallBadgeUrl && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-neutral-950 border border-neutral-700 p-0.5 flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={smallBadgeUrl}
                        alt="badge"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain rounded-full"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Primary Title / Artist */}
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-white font-sans truncate leading-snug">
                    {act.details || act.name}
                  </div>
                  <div className="text-[11px] text-neutral-400 font-mono truncate leading-snug">
                    {act.state || (act.details ? act.name : "")}
                  </div>
                </div>

                {/* Right: Clean Timestamp (single row) or Aligned Badge + Timestamp (multi-row) */}
                {isSingleRow ? (
                  activityElapsed &&
                  activityTotal && (
                    <DurationDisplay
                      elapsed={activityElapsed}
                      total={activityTotal}
                      size="sm"
                    />
                  )
                ) : (
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <ActivityStatusBadge
                      isListening={isListening}
                      isWatching={isWatching}
                      appIconUrl={appIconUrl}
                      appName={act.name}
                    />
                    {activityElapsed && activityTotal && (
                      <DurationDisplay
                        elapsed={activityElapsed}
                        total={activityTotal}
                        size="xs"
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Hairline Edge-to-Edge Progress Bar (GPU-composited scaleX) */}
              {activityProgress !== null && (
                <div className="w-full bg-neutral-800/75 h-[2px] overflow-hidden">
                  <div
                    className="w-full bg-gradient-to-r from-neutral-400 to-white h-full origin-left transition-transform duration-1000 ease-linear shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                    style={{ transform: `scaleX(${activityProgress / 100})` }}
                  />
                </div>
              )}
            </div>
          );
        })}

        {/* Spotify Compact Row */}
        {isListeningSpotify && lanyardData.spotify && (
          <div
            className={`relative hover:bg-neutral-900/40 transition-colors shrink-0 ${
              isSingleRow ? "flex-1 flex flex-col justify-between" : ""
            }`}
          >
            <div className="px-3 py-2 flex items-center gap-3 my-auto">
              <div
                className={`relative rounded-lg overflow-hidden border border-neutral-800 bg-neutral-950 shrink-0 ${
                  isSingleRow ? "w-11 h-11" : "w-10 h-10"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lanyardData.spotify.album_art_url}
                  alt={lanyardData.spotify.album}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <a
                  href={`https://open.spotify.com/track/${lanyardData.spotify.track_id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 max-w-full text-xs font-semibold text-white font-sans hover:underline leading-snug group/link"
                >
                  <span className="truncate">{lanyardData.spotify.song}</span>
                  <ExternalLink className="w-2.5 h-2.5 text-neutral-400 group-hover/link:text-white shrink-0 transition-colors" />
                </a>
                <div className="text-[11px] text-neutral-400 font-mono truncate leading-snug">
                  {lanyardData.spotify.artist}
                </div>
              </div>

              {isSingleRow ? (
                <DurationDisplay
                  elapsed={elapsedStr}
                  total={durationStr}
                  size="sm"
                />
              ) : (
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <ActivityStatusBadge
                    isListening
                    isWatching={false}
                    appIconUrl="https://skillicons.dev/icons?i=spotify&theme=dark"
                    appName="Spotify"
                  />
                  <DurationDisplay
                    elapsed={elapsedStr}
                    total={durationStr}
                    size="xs"
                  />
                </div>
              )}
            </div>

            <div className="w-full bg-neutral-800/75 h-[2px] overflow-hidden">
              <div
                className="w-full bg-gradient-to-r from-neutral-400 to-white h-full origin-left transition-transform duration-1000 ease-linear shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
