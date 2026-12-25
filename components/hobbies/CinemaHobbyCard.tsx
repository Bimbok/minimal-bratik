"use client";

import React from "react";
import { Film, Play, Star, Tv } from "lucide-react";
import { TraktData } from "../../lib/portfolio-data";
import { TraktIcon } from "../BrandIcons";
import { Badge } from "../ui";
import {
  HobbyCardShell,
  HobbyCardFooter,
  HobbyBoxedStats,
  LiveEqualizerLabel,
} from "./HobbyCard";

interface CinemaHobbyCardProps {
  cinemaData: TraktData;
  isLoading?: boolean;
  onOpenModal: () => void;
}

export const CinemaHobbyCard: React.FC<CinemaHobbyCardProps> = ({
  cinemaData,
  isLoading = false,
  onOpenModal,
}) => {
  const isWatching = Boolean(cinemaData.nowWatching);
  const spotlight =
    cinemaData.nowWatching ||
    (cinemaData.featured
      ? {
          title: cinemaData.featured.title,
          posterUrl: cinemaData.featured.posterUrl,
          rating: cinemaData.featured.rating,
          year: cinemaData.featured.year,
          url: cinemaData.featured.url,
          overview: cinemaData.featured.overview,
        }
      : null);

  return (
    <HobbyCardShell
      accentViaClassName="via-[#7349CC] opacity-40 group-hover:opacity-100"
      icon={<TraktIcon className="w-6 h-6 text-[#7349CC]" />}
      title="Cinema & Television"
      badgeLabel="Hobby 04"
      subtitle="Psychological Thrillers, Mythological Crime & Web Series tracked live via Trakt.tv."
    >
      <HobbyBoxedStats
        isLoading={isLoading}
        stats={[
          { label: "Episodes", value: cinemaData.stats.episodesWatched },
          { label: "Shows", value: cinemaData.stats.showsWatched },
          { label: "Hours Watched", value: `${cinemaData.stats.totalHours}h` },
          { label: "Movies", value: cinemaData.stats.moviesWatched },
        ]}
      />

      {/* Main Content: Featured / Live Watching + Recent History Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-4">
        {spotlight && (
          <div className="lg:col-span-5 p-3.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 flex flex-col justify-between space-y-3 relative overflow-hidden group/top">
            <div className="flex items-center justify-between text-xs font-mono">
              {isWatching ? (
                <LiveEqualizerLabel label="Now Watching" />
              ) : (
                <span className="text-[10px] text-[#7349CC] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Film className="w-3 h-3 text-[#7349CC]" />
                  <span>Currently Binging</span>
                </span>
              )}
              <Badge
                variant={isWatching ? "status" : "subtle"}
                className={
                  isWatching
                    ? "text-sky-400 border-sky-800/60 bg-sky-950/60 text-[9px]"
                    : "text-[9px]"
                }
              >
                {isWatching ? "Live Stream" : "Featured"}
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-14 aspect-[2/3] rounded-lg bg-neutral-900 border border-neutral-800 overflow-hidden shrink-0 shadow-lg relative flex items-center justify-center">
                {spotlight.posterUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={spotlight.posterUrl}
                    alt={spotlight.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <Tv className="w-6 h-6 text-neutral-400 m-auto" />
                )}
              </div>

              <div className="min-w-0">
                <h4 className="font-bold text-sm text-white font-sans tracking-tight truncate">
                  {spotlight.title}
                </h4>
                <div className="text-xs text-neutral-400 font-mono truncate flex items-center gap-2 mt-0.5">
                  {spotlight.year && <span>{spotlight.year}</span>}
                  {spotlight.rating && (
                    <span className="inline-flex items-center gap-0.5 text-amber-400 font-semibold">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      <span>{spotlight.rating}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {spotlight.url && (
              <a
                href={spotlight.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white font-medium hover:underline pt-1"
              >
                <Play className="w-3 h-3 fill-current text-white" />
                <span>Explore on Trakt.tv</span>
              </a>
            )}
          </div>
        )}

        {/* Right Column: Recent Watched Episodes & Movies */}
        <div className="lg:col-span-7 space-y-1.5">
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Recently Watched</span>
            <span>From Stremio / Web</span>
          </div>

          <div className="space-y-1.5">
            {cinemaData.recentHistory.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="p-2 rounded-lg bg-[#0c0d11] border border-neutral-700/50 hover:border-neutral-500/70 transition-colors flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {item.posterUrl || item.screenshotUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.screenshotUrl || item.posterUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-10 h-7 rounded object-cover shrink-0"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <Film className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  )}
                  <span className="font-semibold text-neutral-200 truncate font-sans">
                    {item.showTitle ? `${item.showTitle}: ` : ""}
                    {item.title}
                  </span>
                  {item.season && item.number && (
                    <span className="text-[10px] font-mono text-neutral-400 shrink-0">
                      S{item.season}E{item.number}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-mono text-neutral-400 shrink-0">
                  {item.watchedAt}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <HobbyCardFooter
        className="mt-0"
        summary={
          <>
            <span className="text-white font-semibold">{cinemaData.stats.showsWatched} TV Shows</span>
            <span>•</span>
            <span>{cinemaData.stats.episodesWatched} Episodes</span>
            <span>•</span>
            <span>{cinemaData.stats.moviesWatched} Movies</span>
            <span>•</span>
            <span className="text-neutral-400">{cinemaData.stats.totalHours}h Screen Time</span>
          </>
        }
        actionLabel="Explore Cinema Vault"
        onAction={onOpenModal}
        profileUrl={cinemaData.traktProfileUrl}
        profileLabel="Trakt Profile"
        profileIcon={<TraktIcon className="w-3.5 h-3.5 text-[#7349CC]" />}
      />
    </HobbyCardShell>
  );
};
