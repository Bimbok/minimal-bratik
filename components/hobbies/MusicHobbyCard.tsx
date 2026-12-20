"use client";

import React from "react";
import { Disc, Heart, Play } from "lucide-react";
import { MusicData } from "../../lib/portfolio-data";
import { ListenBrainzIcon } from "../BrandIcons";
import { Badge } from "../ui";
import {
  HobbyCardShell,
  HobbyCardFooter,
  HobbyBoxedStats,
  LiveEqualizerLabel,
} from "./HobbyCard";

interface MusicHobbyCardProps {
  musicData: MusicData;
  onOpenModal: () => void;
}

export const MusicHobbyCard: React.FC<MusicHobbyCardProps> = ({
  musicData,
  onOpenModal,
}) => {
  const isNowPlaying = Boolean(musicData.nowPlaying);
  const spotlight = musicData.nowPlaying || musicData.topTrack;

  return (
    <HobbyCardShell
      accentViaClassName="via-[#eb743b] opacity-40 group-hover:opacity-100"
      icon={<ListenBrainzIcon className="w-5 h-5" />}
      title="Music & Audio Streaming"
      badgeLabel="Hobby 03"
      subtitle="Bollywood, Sufi & Indie flow-state soundtrack scrobbled live via ListenBrainz."
    >
      <HobbyBoxedStats
        stats={[
          { label: "Listens", value: musicData.stats.scrobbles.toLocaleString() },
          { label: "Artists", value: musicData.stats.artists },
          { label: "Loved Tracks", value: musicData.stats.lovedTracks },
          { label: "This Week", value: musicData.stats.scrobblesThisWeek || 311 },
        ]}
      />

      {/* Main Content: Featured Obsession Track + Recent Scrobbles Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-4">
        {spotlight && (
          <div className="lg:col-span-5 p-3.5 rounded-xl bg-neutral-950/90 border border-neutral-800 flex flex-col justify-between space-y-3 relative overflow-hidden group/top">
            <div className="flex items-center justify-between text-xs font-mono">
              {isNowPlaying ? (
                <LiveEqualizerLabel label="Now Playing" />
              ) : (
                <span className="text-[10px] text-[#eb743b] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Heart className="w-3 h-3 fill-current" />
                  <span>Top All-Time Track</span>
                </span>
              )}
              <Badge
                variant={isNowPlaying ? "status" : "subtle"}
                className={
                  isNowPlaying
                    ? "text-emerald-400 border-emerald-800/60 bg-emerald-950/60 text-[9px]"
                    : "text-[9px]"
                }
              >
                {isNowPlaying ? "Live Stream" : "Rank #1"}
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`relative w-12 h-12 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center shrink-0 shadow-lg overflow-hidden transition-transform duration-700 ${
                  isNowPlaying ? "animate-spin [animation-duration:8s]" : "group-hover/top:rotate-90"
                }`}
              >
                {spotlight.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={spotlight.imageUrl}
                    alt={spotlight.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full opacity-80"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : null}
                <div className="absolute w-4 h-4 rounded-full bg-neutral-950 border border-neutral-600 flex items-center justify-center">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isNowPlaying ? "bg-emerald-400" : "bg-[#eb743b]"
                    }`}
                  />
                </div>
              </div>

              <div className="min-w-0">
                <h4 className="font-bold text-sm text-white font-sans tracking-tight truncate">
                  {spotlight.name}
                </h4>
                <p className="text-xs text-neutral-400 font-mono truncate">
                  {spotlight.artist}{" "}
                  {spotlight.album && <span className="text-neutral-500">• {spotlight.album}</span>}
                </p>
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
                <span>{isNowPlaying ? "Listen on ListenBrainz" : "Explore Track"}</span>
              </a>
            )}
          </div>
        )}

        {/* Right Column: Recent Tracks Mini-Feed */}
        <div className="lg:col-span-7 space-y-1.5">
          <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Recently Scrobbled</span>
            <span>From LastWave / YTM</span>
          </div>

          <div className="space-y-1.5">
            {musicData.recentTracks.slice(0, 3).map((track, idx) => (
              <div
                key={idx}
                className="p-2 rounded-lg bg-neutral-950/60 border border-neutral-850 hover:border-neutral-700 transition-colors flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {track.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={track.imageUrl}
                      alt={track.name}
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded object-cover shrink-0"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <Disc className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  )}
                  <span className="font-semibold text-neutral-200 truncate font-sans">
                    {track.name}
                  </span>
                  <span className="text-neutral-500 font-mono text-[11px] truncate">
                    — {track.artist}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {track.nowPlaying ? (
                    <Badge
                      variant="status"
                      className="text-emerald-400 border-emerald-800/60 bg-emerald-950/60 text-[9px] py-0 px-1.5"
                    >
                      Now Playing
                    </Badge>
                  ) : (
                    <span className="text-[10px] font-mono text-neutral-500 shrink-0">
                      {track.playedAt}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <HobbyCardFooter
        className="mt-0"
        summary={
          <>
            <span className="text-white font-semibold">{musicData.stats.artists} Artists</span>
            <span>•</span>
            <span>{musicData.stats.lovedTracks} Loved Tracks</span>
            <span>•</span>
            <span className="text-neutral-500 truncate">
              Top:{" "}
              {musicData.topArtists?.slice(0, 3).map((a) => a.name).join(", ") ||
                "Kishore Kumar, Mohammed Rafi, Arijit Singh"}
            </span>
          </>
        }
        actionLabel="Explore Music Vault"
        onAction={onOpenModal}
        profileUrl={
          musicData.listenbrainzProfileUrl ||
          musicData.lastfmProfileUrl ||
          "https://listenbrainz.org/user/bimbok/"
        }
        profileLabel="ListenBrainz Profile"
        profileIcon={<ListenBrainzIcon className="w-3.5 h-3.5" />}
      />
    </HobbyCardShell>
  );
};
