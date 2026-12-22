"use client";

import React, { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useThemeContext } from "../lib/theme-context";
import { PORTFOLIO_DATA, AnimeItem, MusicData, TraktData } from "../lib/portfolio-data";
import { Section, TabNavigation } from "./ui";
import { MyAnimeListIcon, HyprlandIcon, ListenBrainzIcon, TraktIcon } from "./BrandIcons";
import { AnimeHobbyCard } from "./hobbies/AnimeHobbyCard";
import { RiceHobbyCard } from "./hobbies/RiceHobbyCard";
import { MusicHobbyCard } from "./hobbies/MusicHobbyCard";
import { CinemaHobbyCard } from "./hobbies/CinemaHobbyCard";

type HobbyTab = "anime" | "linux" | "music" | "cinema";

const DEFAULT_ANIME_STATS = {
  daysWatched: 7.2,
  meanScore: 8.47,
  totalEntries: 20,
  episodesWatched: 416,
  watching: 1,
  completed: 19,
};

export const HobbySection: React.FC = () => {
  const { setAnimeModalOpen, setRiceModalOpen, setMusicModalOpen, setMovieModalOpen, showToast } =
    useThemeContext();
  const riceData = PORTFOLIO_DATA.hobbies.linuxRice;

  const [activeTab, setActiveTab] = useState<HobbyTab>("anime");
  const [animeData, setAnimeData] = useState<AnimeItem[]>(PORTFOLIO_DATA.hobbies.anime);
  const [profileUrl, setProfileUrl] = useState<string>(PORTFOLIO_DATA.hobbies.animeProfileUrl);
  const [musicData, setMusicData] = useState<MusicData | undefined>(PORTFOLIO_DATA.hobbies.music);
  const [cinemaData, setCinemaData] = useState<TraktData | undefined>(PORTFOLIO_DATA.hobbies.cinema);
  const [stats, setStats] = useState(PORTFOLIO_DATA.hobbies.stats || DEFAULT_ANIME_STATS);
  const [isAnimeLoading, setIsAnimeLoading] = useState(false);
  const [isMusicLoading, setIsMusicLoading] = useState(false);
  const [isCinemaLoading, setIsCinemaLoading] = useState(false);

  // Fetch dynamic public profile data via Jikan/MAL API route
  useEffect(() => {
    let isMounted = true;
    const rafId = requestAnimationFrame(() => {
      if (isMounted) setIsAnimeLoading(true);
    });

    fetch(`/api/anime?username=${PORTFOLIO_DATA.hobbies.myAnimeListUsername || "Bimbok"}`)
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;
        if (Array.isArray(data?.anime) && data.anime.length > 0) setAnimeData(data.anime);
        if (data?.profileUrl) setProfileUrl(data.profileUrl);
        if (data?.stats) setStats(data.stats);
      })
      .catch(() => {
        // Fallback already in place
      })
      .finally(() => {
        cancelAnimationFrame(rafId);
        if (isMounted) setIsAnimeLoading(false);
      });

    return () => {
      isMounted = false;
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Smart polling for ListenBrainz (every 15s while tab is visible)
  useEffect(() => {
    let isMounted = true;
    let hydratedFromCache = false;

    const fetchMusic = async (isInitial = false) => {
      if (!isInitial && typeof document !== "undefined" && document.visibilityState !== "visible") {
        return;
      }

      if (!hydratedFromCache) {
        hydratedFromCache = true;
        let hasCache = false;
        try {
          const cached = sessionStorage.getItem("bimbok_listenbrainz_cache");
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed?.stats && isMounted) {
              setMusicData(parsed);
              hasCache = true;
            }
          }
        } catch {
          // ignore
        }
        if (!hasCache && isMounted) setIsMusicLoading(true);
      }

      try {
        const res = await fetch(
          `/api/listenbrainz?username=${encodeURIComponent(PORTFOLIO_DATA.hobbies.music?.listenbrainzUsername || "bimbok")}`,
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && data?.success && data?.music) {
          setMusicData(data.music);
          try {
            sessionStorage.setItem("bimbok_listenbrainz_cache", JSON.stringify(data.music));
          } catch {
            // ignore
          }
        }
      } catch {
        // Keep fallback data
      } finally {
        if (isInitial && isMounted) setIsMusicLoading(false);
      }
    };

    fetchMusic(true);
    const interval = setInterval(() => fetchMusic(false), 15_000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Smart polling for Trakt.tv Cinema & Series (every 30s while tab is visible)
  useEffect(() => {
    let isMounted = true;
    let hydratedFromCache = false;

    const fetchCinema = async (isInitial = false) => {
      if (!isInitial && typeof document !== "undefined" && document.visibilityState !== "visible") {
        return;
      }

      if (!hydratedFromCache) {
        hydratedFromCache = true;
        let hasCache = false;
        try {
          const cached = sessionStorage.getItem("bimbok_trakt_cache");
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed?.stats && isMounted) {
              setCinemaData(parsed);
              hasCache = true;
            }
          }
        } catch {
          // ignore
        }
        if (!hasCache && isMounted) setIsCinemaLoading(true);
      }

      try {
        const res = await fetch(
          `/api/trakt?username=${encodeURIComponent(PORTFOLIO_DATA.hobbies.cinema?.traktUsername || "bimbok")}`,
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && data?.success && data?.cinema) {
          setCinemaData(data.cinema);
          try {
            sessionStorage.setItem("bimbok_trakt_cache", JSON.stringify(data.cinema));
          } catch {
            // ignore
          }
        }
      } catch {
        // Keep fallback data
      } finally {
        if (isInitial && isMounted) setIsCinemaLoading(false);
      }
    };

    fetchCinema(true);
    const interval = setInterval(() => fetchCinema(false), 30_000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const tabs = [
    {
      id: "anime" as const,
      label: "Anime",
      icon: <MyAnimeListIcon className="w-3.5 h-3.5 text-[#2E51A2] shrink-0" />,
    },
    ...(riceData
      ? [
          {
            id: "linux" as const,
            label: "Linux",
            icon: (isActive: boolean) => (
              <HyprlandIcon
                className={`w-3.5 h-3.5 shrink-0 ${
                  isActive ? "text-[#0891b2]" : "text-[#58E1FF]"
                }`}
              />
            ),
          },
        ]
      : []),
    ...(musicData
      ? [
          {
            id: "music" as const,
            label: "Music",
            icon: <ListenBrainzIcon className="w-3.5 h-3.5 shrink-0" />,
            badge: musicData.nowPlaying ? (
              <span
                className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse shrink-0"
                title="Now Playing"
              />
            ) : undefined,
          },
        ]
      : []),
    ...(cinemaData
      ? [
          {
            id: "cinema" as const,
            label: "Cinema",
            icon: <TraktIcon className="w-3.5 h-3.5 text-[#7349CC] shrink-0" />,
            badge: cinemaData.nowWatching ? (
              <span
                className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse shrink-0"
                title="Now Watching"
              />
            ) : undefined,
          },
        ]
      : []),
  ];

  return (
    <Section id="hobbies" className="space-y-5 pt-4">
      {/* Section Header + Existing TabNavigation Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-800/80">
        <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-sans flex items-center gap-2">
          <Heart className="w-5 h-5 text-neutral-400" />
          <span>Hobbies & Personal Life</span>
        </h2>

        <TabNavigation
          layoutId="hobbies-section-tabs"
          size="sm"
          tabs={tabs}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id)}
        />
      </div>

      {/* Active Hobby Module */}
      <div role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            {activeTab === "anime" && (
              <AnimeHobbyCard
                animeData={animeData}
                stats={stats}
                profileUrl={profileUrl}
                isLoading={isAnimeLoading}
                onOpenModal={() => setAnimeModalOpen(true)}
              />
            )}

            {activeTab === "linux" && riceData && (
              <RiceHobbyCard
                riceData={riceData}
                onOpenModal={() => setRiceModalOpen(true)}
                showToast={showToast}
              />
            )}

            {activeTab === "music" && musicData && (
              <MusicHobbyCard
                musicData={musicData}
                isLoading={isMusicLoading}
                onOpenModal={() => setMusicModalOpen(true)}
              />
            )}

            {activeTab === "cinema" && cinemaData && (
              <CinemaHobbyCard
                cinemaData={cinemaData}
                isLoading={isCinemaLoading}
                onOpenModal={() => setMovieModalOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
};
