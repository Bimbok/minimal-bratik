"use client";

import React, { useState } from "react";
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
  isLoading?: boolean;
  onOpenModal: () => void;
}

const TrackThumb: React.FC<{ src?: string; alt: string; className?: string }> = ({
  src,
  alt,
  className = "w-9 h-9 rounded-lg",
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src && src !== failedSrc);

  return (
    <div
      className={`${className} bg-neutral-900 border border-neutral-800 overflow-hidden shrink-0 flex items-center justify-center`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src || null)}
        />
      ) : (
        <Disc className="w-4 h-4 text-neutral-400" />
      )}
    </div>
  );
};

export const MusicHobbyCard: React.FC<MusicHobbyCardProps> = ({
  musicData,
  isLoading = false,
  onOpenModal,
}) => {
  const [failedSpotlightSrc, setFailedSpotlightSrc] = useState<string | null>(null);
  const isNowPlaying = Boolean(musicData.nowPlaying);
  const spotlight = musicData.nowPlaying || musicData.topTrack;
  const showSpotlightArt = Boolean(spotlight?.imageUrl && spotlight.imageUrl !== failedSpotlightSrc);

  // Avoid repeating the currently playing track inside the 3-row Recently Scrobbled feed
  const nowPlayingName = musicData.nowPlaying?.name.trim().toLowerCase();
  const distinctRecent = musicData.recentTracks.filter((track) => {
    if (track.nowPlaying) return false;
    if (nowPlayingName && track.name.trim().toLowerCase() === nowPlayingName) return false;
    return true;
  });
  const feedTracks = (distinctRecent.length > 0 ? distinctRecent : musicData.recentTracks).slice(0, 3);

  return (
    <HobbyCardShell
      accentViaClassName="via-[#eb743b] opacity-40 group-hover:opacity-100"
      icon={<ListenBrainzIcon className="w-5 h-5" />}
      title="Music & Audio Streaming"
      badgeLabel="Hobby 03"
      subtitle="Bollywood, Sufi & Indie flow-state soundtrack scrobbled live via ListenBrainz."
    >
      <HobbyBoxedStats
        isLoading={isLoading}
        stats={[
          { label: "Listens", value: musicData.stats.scrobbles.toLocaleString() },
          { label: "Artists", value: musicData.stats.artists },
          { label: "Loved Tracks", value: musicData.stats.lovedTracks },
          { label: "This Week", value: musicData.stats.scrobblesThisWeek || 0 },
        ]}
      />

      {/* Main Content: Featured Obsession Track + Recent Scrobbles Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-4">
        {spotlight && (
          <div className="lg:col-span-5 p-3.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 flex flex-col justify-between space-y-3 relative overflow-hidden group/top">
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
                    ? "text-sky-400 border-sky-800/60 bg-sky-950/60 text-[9px]"
                    : "text-[9px]"
                }
              >
                {isNowPlaying ? "Live Stream" : "Rank #1"}
              </Badge>
            </div>

            <div className="flex items-center gap-3.5">
              {/* Vinyl disc with album artwork */}
              <div
                className={`relative w-14 h-14 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center shrink-0 shadow-lg overflow-hidden transition-transform duration-700 ${
                  isNowPlaying ? "animate-spin [animation-duration:8s]" : "group-hover/top:rotate-90"
                }`}
              >
                {showSpotlightArt ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={spotlight.imageUrl}
                    alt={spotlight.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full"
                    onError={() => setFailedSpotlightSrc(spotlight.imageUrl || null)}
                  />
                ) : (
                  <Disc className="w-7 h-7 text-neutral-400" />
                )}
                <div className="absolute w-4 h-4 rounded-full bg-neutral-950 border border-neutral-600 flex items-center justify-center shadow">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isNowPlaying ? "bg-sky-400" : "bg-[#eb743b]"
                    }`}
                  />
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-sm text-white font-sans tracking-tight truncate">
                  {spotlight.name}
                </h4>
                <p className="text-xs text-neutral-400 font-mono truncate mt-0.5">
                  {spotlight.artist}
                </p>
                {spotlight.album && (
                  <p className="text-[11px] text-neutral-400 font-sans truncate mt-0.5">
                    {spotlight.album}
                  </p>
                )}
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
                <span>{isNowPlaying ? "Listen / View Track" : "Explore Track"}</span>
              </a>
            )}
          </div>
        )}

        {/* Right Column: Recent Tracks Mini-Feed */}
        <div className="lg:col-span-7 space-y-1.5">
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Recently Scrobbled</span>
            <span>Via YTM / Scrobbler</span>
          </div>

          <div className="space-y-1.5">
            {feedTracks.map((track, idx) => (
              <a
                key={`${track.id || track.name}-${idx}`}
                href={track.url || musicData.listenbrainzProfileUrl || "https://listenbrainz.org/user/bimbok/"}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0c0d11] border border-neutral-700/50 hover:border-neutral-500/70 transition-colors flex items-center justify-between gap-3 text-xs group/track"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <TrackThumb src={track.imageUrl} alt={track.name} />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-neutral-100 group-hover/track:text-white truncate font-sans leading-snug">
                      {track.name}
                    </div>
                    <div className="text-neutral-400 font-mono text-[11px] truncate leading-snug">
                      {track.artist}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {track.nowPlaying ? (
                    <Badge
                      variant="status"
                      className="text-sky-400 border-sky-800/60 bg-sky-950/60 text-[9px] py-0 px-1.5"
                    >
                      Now Playing
                    </Badge>
                  ) : (
                    <span className="text-[10px] font-mono text-neutral-400 shrink-0">
                      {track.playedAt}
                    </span>
                  )}
                </div>
              </a>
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
            <span className="text-neutral-400 max-w-full sm:truncate">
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
