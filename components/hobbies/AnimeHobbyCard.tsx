"use client";

import React from "react";
import { Star, Play } from "lucide-react";
import { AnimeItem } from "../../lib/portfolio-data";
import { audioEngine } from "../../lib/audio";
import { MyAnimeListIcon } from "../BrandIcons";
import { HobbyCardShell, HobbyCardFooter } from "./HobbyCard";
import { Skeleton } from "../ui";

interface AnimeStats {
  daysWatched: number;
  meanScore: number;
  totalEntries: number;
  episodesWatched: number;
  watching: number;
  completed: number;
}

interface AnimeHobbyCardProps {
  animeData: AnimeItem[];
  stats: AnimeStats;
  profileUrl: string;
  isLoading?: boolean;
  onOpenModal: () => void;
}

export const AnimeHobbyCard: React.FC<AnimeHobbyCardProps> = ({
  animeData,
  stats,
  profileUrl,
  isLoading = false,
  onOpenModal,
}) => {
  // Featured 1-2 anime: Watching first, then recently completed
  const watchingAnime = animeData.filter((a) => a.status === "watching");
  const completedAnime = animeData.filter((a) => a.status === "completed");
  const displayAnime = [...watchingAnime, ...completedAnime].slice(0, 2);

  return (
    <HobbyCardShell
      accentViaClassName="via-[#2E51A2] opacity-50 group-hover:opacity-100"
      iconBoxClassName="group-hover:border-[#2E51A2]/40"
      icon={<MyAnimeListIcon className="w-5.5 h-5.5 text-[#2E51A2]" />}
      title="Anime & Manga Watchlist"
      badgeLabel="Hobby 01"
      subtitle="Directly synced with official MyAnimeList profile & statistics."
    >
      {/* Quick Profile Stat Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 p-2.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 text-center font-mono">
        <div className="px-2 py-1">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Days Watched</div>
          <div className="text-xs sm:text-sm font-bold text-white mt-0.5 h-5 flex items-center justify-center">
            {isLoading ? <Skeleton className="h-3.5 w-14" /> : `${stats.daysWatched} Days`}
          </div>
        </div>
        <div className="px-2 py-1 border-l border-neutral-800/80">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Mean Score</div>
          <div className="text-xs sm:text-sm font-bold text-amber-300 mt-0.5 h-5 flex items-center justify-center gap-1">
            {isLoading ? (
              <Skeleton className="h-3.5 w-12" />
            ) : (
              <>
                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                <span>{stats.meanScore.toFixed(2)}</span>
              </>
            )}
          </div>
        </div>
        <div className="px-2 py-1 border-l border-neutral-800/80">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Episodes</div>
          <div className="text-xs sm:text-sm font-bold text-white mt-0.5 h-5 flex items-center justify-center">
            {isLoading ? <Skeleton className="h-3.5 w-14" /> : `${stats.episodesWatched} Eps`}
          </div>
        </div>
        <div className="px-2 py-1 border-l border-neutral-800/80">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Completed</div>
          <div className="text-xs sm:text-sm font-bold text-sky-400 mt-0.5 h-5 flex items-center justify-center">
            {isLoading ? <Skeleton className="h-3.5 w-14" /> : `${stats.completed} Titles`}
          </div>
        </div>
      </div>

      {/* Recently Updated / Currently Watching Anime Cards (1-2 Featured) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayAnime.map((item) => {
          const progressPercent =
            item.totalEpisodes > 0
              ? Math.min(100, Math.round((item.episodesWatched / item.totalEpisodes) * 100))
              : 0;
          const subtitleText =
            item.titleEnglish && item.titleEnglish !== item.title
              ? item.titleEnglish
              : item.titleJapanese;

          return (
            <div
              key={item.id}
              onClick={() => {
                audioEngine.playKeyClick("down");
                onOpenModal();
              }}
              className="p-3.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 hover:border-neutral-500/70 transition-all cursor-pointer flex gap-3.5 group/card"
            >
              {/* Anime Poster with Hover Scaling */}
              <div className="relative w-20 sm:w-24 h-28 sm:h-32 rounded-lg overflow-hidden shrink-0 bg-neutral-950 border border-neutral-800 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const currentSrc = e.currentTarget.src;
                    if (!currentSrc.includes("/api/anime/proxy") && item.imageUrl.startsWith("http")) {
                      e.currentTarget.src = `/api/anime/proxy?url=${encodeURIComponent(item.imageUrl)}`;
                    }
                  }}
                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                {item.status === "watching" && (
                  <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/85 border border-sky-500/50 text-[9px] font-bold text-sky-400 flex items-center gap-1 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                    Watching
                  </div>
                )}
              </div>

              {/* Anime Details */}
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-1.5">
                    <h4 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 font-sans group-hover/card:text-neutral-100 transition-colors">
                      {item.title}
                    </h4>
                    <span className="px-1.5 py-0.5 rounded bg-neutral-950 border border-neutral-800 text-[10px] font-bold text-amber-300 shrink-0 flex items-center gap-1 font-mono">
                      <Star className="w-2.5 h-2.5 fill-amber-300 text-amber-300" />
                      {item.score.toFixed(1)}
                    </span>
                  </div>

                  {subtitleText && (
                    <p className="text-[10px] text-neutral-400 truncate mt-0.5 font-sans">
                      {subtitleText}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {item.genres.slice(0, 2).map((genre, gIdx) => (
                      <span
                        key={gIdx}
                        className="text-[9px] px-1.5 py-0.2 rounded bg-neutral-950 border border-neutral-800 text-neutral-400 font-mono"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Progress Bar & Episodes */}
                <div className="mt-2.5 pt-2 border-t border-neutral-800/80">
                  <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                    <span className="text-sky-400 font-semibold flex items-center gap-1">
                      <Play className="w-2.5 h-2.5 fill-current" />
                      Ep {item.episodesWatched} / {item.totalEpisodes}
                    </span>
                    <span className="text-[9px] text-neutral-400">{progressPercent}%</span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-neutral-950 border border-neutral-800 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <HobbyCardFooter
        summary={
          <>
            <span className="text-white font-semibold">{stats.totalEntries} titles cataloged</span>
            <span>•</span>
            <span>
              {stats.completed} Completed, {stats.watching} Watching
            </span>
          </>
        }
        actionLabel="View Full List"
        onAction={onOpenModal}
        profileUrl={profileUrl}
        profileLabel="MyAnimeList Profile"
        profileIcon={<MyAnimeListIcon className="w-3.5 h-3.5 text-[#2E51A2]" />}
      />
    </HobbyCardShell>
  );
};
