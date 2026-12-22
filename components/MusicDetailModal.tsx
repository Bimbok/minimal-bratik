"use client";

import React, { useState, useEffect, useRef } from "react";
import { useModalLenis } from "../lib/use-modal-lenis";
import { useThemeContext } from "../lib/theme-context";
import { PORTFOLIO_DATA, MusicData, MusicTrack } from "../lib/portfolio-data";
import { Modal } from "./ui/modal";
import { Button, LinkButton } from "./ui/button";
import { Badge } from "./ui/badge";
import { TabNavigation } from "./ui";
import { ListenBrainzIcon } from "./BrandIcons";
import { Music, Disc, Heart, ExternalLink, Play, Users } from "lucide-react";

const ModalTrackArt: React.FC<{
  track: MusicTrack;
  sizeClassName?: string;
  showEqOverlay?: boolean;
}> = ({ track, sizeClassName = "w-11 h-11 rounded-lg", showEqOverlay = false }) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(track.imageUrl && track.imageUrl !== failedSrc);

  return (
    <div
      className={`relative ${sizeClassName} bg-neutral-900 border border-neutral-800 overflow-hidden shrink-0 flex items-center justify-center`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={track.imageUrl}
          alt={track.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          loading="lazy"
          onError={() => setFailedSrc(track.imageUrl || null)}
        />
      ) : (
        <Music className="w-4 h-4 text-neutral-400" />
      )}
      {showEqOverlay && track.nowPlaying && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <span className="flex items-center gap-0.5 h-3">
            <span className="w-0.5 h-full bg-emerald-400 rounded-full animate-pulse" />
            <span className="w-0.5 h-2/3 bg-emerald-400 rounded-full animate-pulse [animation-delay:150ms]" />
            <span className="w-0.5 h-4/5 bg-emerald-400 rounded-full animate-pulse [animation-delay:300ms]" />
          </span>
        </div>
      )}
    </div>
  );
};

export const MusicDetailModal: React.FC<{ musicData?: MusicData }> = ({ musicData: propData }) => {
  const { musicModalOpen, setMusicModalOpen } = useThemeContext();
  const [activeTab, setActiveTab] = useState<"recent" | "artists" | "topTracks">("recent");
  const [liveMusic, setLiveMusic] = useState<MusicData | undefined>(
    propData || PORTFOLIO_DATA.hobbies.music
  );

  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const scrollContentRef = useRef<HTMLDivElement>(null);

  // Visibility-aware polling from our cached ListenBrainz API endpoint (every 15 seconds)
  useEffect(() => {
    if (!musicModalOpen) return;
    let isMounted = true;

    const fetchLive = async (isInitial = false) => {
      if (!isInitial && typeof document !== "undefined" && document.visibilityState !== "visible") {
        return;
      }

      try {
        const res = await fetch(
          `/api/listenbrainz?username=${encodeURIComponent(
            PORTFOLIO_DATA.hobbies.music?.listenbrainzUsername || "bimbok"
          )}`,
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && data?.success && data?.music) {
          setLiveMusic(data.music);
        }
      } catch {
        // Keep existing data
      }
    };

    fetchLive(true);
    const interval = setInterval(() => fetchLive(false), 15_000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [musicModalOpen]);

  useModalLenis(scrollWrapperRef, scrollContentRef, {
    enabled: musicModalOpen,
    deps: [activeTab, liveMusic],
  });

  const music = liveMusic || PORTFOLIO_DATA.hobbies.music;
  if (!music) return null;

  const stats = music.stats;
  const nowPlaying = music.nowPlaying;
  const recentTracks = nowPlaying
    ? [nowPlaying, ...music.recentTracks.filter((t) => !t.nowPlaying)]
    : music.recentTracks;
  const topArtists = music.topArtists || [];
  const topTrack = music.topTrack;
  const topTracks = music.topTracks || [];
  const lovedTracks = music.lovedTracks || [];

  return (
    <Modal
      isOpen={musicModalOpen}
      onClose={() => setMusicModalOpen(false)}
      title="Music & ListenBrainz Streaming Vault"
      icon={<ListenBrainzIcon className="w-4.5 h-4.5" />}
      maxWidth="4xl"
      className="bg-[#0c0d10] border-neutral-800 text-neutral-200"
      headerActions={
        <LinkButton
          variant="secondary"
          size="sm"
          href={
            music.listenbrainzProfileUrl ||
            music.lastfmProfileUrl ||
            "https://listenbrainz.org/user/bimbok/"
          }
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs gap-1.5"
        >
          <ListenBrainzIcon className="w-3.5 h-3.5" />
          <span>ListenBrainz Profile</span>
          <ExternalLink className="w-3 h-3 text-neutral-400" />
        </LinkButton>
      }
    >
      <div className="space-y-4">
        {/* Profile Card Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-neutral-950 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-neutral-700 bg-neutral-950 shrink-0 shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/banner.png"
                alt="Bimbok"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-neutral-950 border border-neutral-700 flex items-center justify-center p-0.5">
                <ListenBrainzIcon className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-white font-sans tracking-tight">
                  {music.listenbrainzUsername || music.lastfmUsername || "bimbok"}
                </h3>
                <Badge variant="subtle" className="text-[10px]">
                  Scrobbler
                </Badge>
              </div>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Bollywood, Indian Indie, Sufi & Acoustic Flow State
              </p>
            </div>
          </div>

          {/* Quick Counter Badges */}
          <div className="flex items-center gap-2 sm:gap-3 font-mono text-center">
            <div className="px-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800/80">
              <div className="text-sm sm:text-base font-extrabold text-white">
                {stats.scrobbles.toLocaleString()}
              </div>
              <div className="text-[10px] text-neutral-400 uppercase">Listens</div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800/80">
              <div className="text-sm sm:text-base font-extrabold text-white">{stats.artists}</div>
              <div className="text-[10px] text-neutral-400 uppercase">Artists</div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800/80">
              <div className="text-sm sm:text-base font-extrabold text-white">{stats.lovedTracks}</div>
              <div className="text-[10px] text-neutral-400 uppercase">Loved</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3 gap-2 flex-wrap shrink-0">
          <TabNavigation
            layoutId="music-detail-tabs"
            size="sm"
            tabs={[
              {
                id: "recent",
                label: `Recent Listens (${recentTracks.length})`,
                icon: (isActive) => (
                  <Disc className={`w-3.5 h-3.5 ${isActive ? "text-black" : "text-neutral-400"}`} />
                ),
              },
              {
                id: "artists",
                label: `Top Artists (${topArtists.length})`,
                icon: (isActive) => (
                  <Users className={`w-3.5 h-3.5 ${isActive ? "text-black" : "text-neutral-400"}`} />
                ),
              },
              {
                id: "topTracks",
                label: "Obsessions & Favorites",
                icon: <Heart className="w-3.5 h-3.5 text-[#eb743b] fill-current shrink-0" />,
              },
            ]}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as "recent" | "artists" | "topTracks")}
          />

          <span className="text-[10px] text-neutral-400 font-mono hidden sm:inline">
            Scrobbling from YouTube Music & Web Scrobbler
          </span>
        </div>

        {/* Dedicated Smooth Scrollable Body with Lenis momentum */}
        <div
          ref={scrollWrapperRef}
          data-lenis-prevent="true"
          className="overflow-y-auto max-h-[55vh] sm:max-h-[58vh] pr-1.5 focus:outline-none"
        >
          <div ref={scrollContentRef} className="space-y-4">
            {/* Tab 1: Recent Tracks */}
            {activeTab === "recent" && (
              <div className="space-y-2">
                {recentTracks.map((track, idx) => (
                  <div
                    key={`${track.id || track.name}-${idx}`}
                    className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 hover:border-neutral-700 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ModalTrackArt track={track} showEqOverlay />

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <a
                            href={track.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-xs sm:text-sm text-neutral-100 hover:text-white truncate font-sans hover:underline"
                          >
                            {track.name}
                          </a>
                          {track.nowPlaying && (
                            <Badge
                              variant="status"
                              className="text-emerald-400 border-emerald-800/60 bg-emerald-950/50 shrink-0"
                            >
                              Now Playing
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-neutral-400 font-mono truncate">
                          {track.artist}
                          {track.album && <span className="text-neutral-400"> • {track.album}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-right font-mono text-[11px] text-neutral-400">
                      <span>{track.playedAt}</span>
                      {track.url && (
                        <a
                          href={track.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="opacity-0 group-hover:opacity-100 p-1 text-neutral-400 hover:text-white transition-opacity"
                          title="Open track"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: Top Artists */}
            {activeTab === "artists" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {topArtists.map((artist, idx) => (
                  <a
                    key={`${artist.name}-${idx}`}
                    href={artist.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-neutral-950/70 border border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 text-center font-mono font-bold text-neutral-400 text-xs shrink-0">
                        #{idx + 1}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-white font-bold text-xs">
                        {artist.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-white truncate font-sans group-hover:text-neutral-100">
                          {artist.name}
                        </h4>
                        {artist.playcount && (
                          <span className="text-[10px] text-neutral-400 font-mono">
                            {artist.playcount} listens
                          </span>
                        )}
                      </div>
                    </div>
                    <ExternalLink className="w-3 h-3 text-neutral-400 group-hover:text-white transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            )}

            {/* Tab 3: Top Tracks & Real Loved Feedback */}
            {activeTab === "topTracks" && (
              <div className="space-y-5">
                {topTrack && (
                  <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <ModalTrackArt track={topTrack} sizeClassName="w-14 h-14 rounded-xl shadow-lg" />
                      <div className="min-w-0">
                        <Badge variant="accent" className="mb-1 text-[10px]">
                          Current #1 All-Time Obsession
                          {topTrack.playcount ? ` • ${topTrack.playcount} plays` : ""}
                        </Badge>
                        <h4 className="font-bold text-sm text-white font-sans truncate">
                          {topTrack.name}
                        </h4>
                        <p className="text-xs text-neutral-400 font-mono truncate">
                          {topTrack.artist}
                          {topTrack.album && <span className="text-neutral-400"> • {topTrack.album}</span>}
                        </p>
                      </div>
                    </div>
                    {topTrack.url && (
                      <LinkButton
                        variant="secondary"
                        size="sm"
                        href={topTrack.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0"
                      >
                        <span>Listen</span>
                        <Play className="w-3 h-3 fill-current" />
                      </LinkButton>
                    )}
                  </div>
                )}

                {topTracks.length > 1 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-neutral-400 font-mono">
                      Top All-Time Tracks
                    </div>
                    {topTracks.slice(1).map((track, i) => (
                      <a
                        key={`${track.id || track.name}-${i}`}
                        href={track.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700 transition-colors flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-5 text-center font-mono text-[11px] font-bold text-neutral-400 shrink-0">
                            #{i + 2}
                          </span>
                          <ModalTrackArt track={track} sizeClassName="w-8 h-8 rounded-md" />
                          <div className="min-w-0">
                            <div className="font-semibold text-white font-sans truncate">
                              {track.name}
                            </div>
                            <div className="text-neutral-400 font-mono text-[11px] truncate">
                              {track.artist}
                            </div>
                          </div>
                        </div>
                        {typeof track.playcount === "number" && (
                          <Badge variant="subtle" className="text-[10px] shrink-0">
                            {track.playcount} plays
                          </Badge>
                        )}
                      </a>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <div className="text-xs font-bold text-neutral-400 font-mono">
                    Loved Tracks ({stats.lovedTracks} total on ListenBrainz)
                  </div>
                  {lovedTracks.length > 0 ? (
                    lovedTracks.map((track, i) => (
                      <a
                        key={`${track.id || track.name}-${i}`}
                        href={track.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg bg-neutral-950/50 border border-neutral-800 hover:border-neutral-700 transition-colors flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Heart className="w-3.5 h-3.5 text-[#eb743b] fill-current shrink-0" />
                          <ModalTrackArt track={track} sizeClassName="w-8 h-8 rounded-md" />
                          <div className="min-w-0">
                            <div className="font-semibold text-white font-sans truncate">
                              {track.name}
                            </div>
                            <div className="text-neutral-400 font-mono text-[11px] truncate">
                              {track.artist}
                              {track.album && <span className="text-neutral-400"> • {track.album}</span>}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {track.playedAt && (
                            <span className="text-[10px] font-mono text-neutral-400 hidden sm:inline">
                              {track.playedAt}
                            </span>
                          )}
                          <Badge variant="subtle" className="text-[9px]">
                            Loved
                          </Badge>
                        </div>
                      </a>
                    ))
                  ) : (
                    <div className="p-4 rounded-xl bg-neutral-950/40 border border-neutral-800/80 text-xs text-neutral-400 font-sans text-center">
                      Loved tracks synced from ListenBrainz feedback will appear here.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400 font-mono shrink-0">
          <span>Connected via ListenBrainz API</span>
          <Button variant="default" size="sm" onClick={() => setMusicModalOpen(false)}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};
