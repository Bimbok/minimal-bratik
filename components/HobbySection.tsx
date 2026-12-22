"use client";

import React, { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useThemeContext } from "../lib/theme-context";
import { PORTFOLIO_DATA, AnimeItem, MusicData, TraktData } from "../lib/portfolio-data";
import { Section } from "./ui";
import { AnimeHobbyCard } from "./hobbies/AnimeHobbyCard";
import { RiceHobbyCard } from "./hobbies/RiceHobbyCard";
import { MusicHobbyCard } from "./hobbies/MusicHobbyCard";
import { CinemaHobbyCard } from "./hobbies/CinemaHobbyCard";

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

  const [animeData, setAnimeData] = useState<AnimeItem[]>(PORTFOLIO_DATA.hobbies.anime);
  const [profileUrl, setProfileUrl] = useState<string>(PORTFOLIO_DATA.hobbies.animeProfileUrl);
  const [musicData, setMusicData] = useState<MusicData | undefined>(PORTFOLIO_DATA.hobbies.music);
  const [cinemaData, setCinemaData] = useState<TraktData | undefined>(PORTFOLIO_DATA.hobbies.cinema);
  const [stats, setStats] = useState(PORTFOLIO_DATA.hobbies.stats || DEFAULT_ANIME_STATS);

  // Fetch dynamic public profile data via Jikan/MAL API route
  useEffect(() => {
    fetch(`/api/anime?username=${PORTFOLIO_DATA.hobbies.myAnimeListUsername || "Bimbok"}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.anime) && data.anime.length > 0) setAnimeData(data.anime);
        if (data?.profileUrl) setProfileUrl(data.profileUrl);
        if (data?.stats) setStats(data.stats);
      })
      .catch(() => {
        // Fallback already in place
      });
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
        try {
          const cached = sessionStorage.getItem("bimbok_listenbrainz_cache");
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed?.stats && isMounted) setMusicData(parsed);
          }
        } catch {
          // ignore
        }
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
        try {
          const cached = sessionStorage.getItem("bimbok_trakt_cache");
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed?.stats && isMounted) setCinemaData(parsed);
          }
        } catch {
          // ignore
        }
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
      }
    };

    fetchCinema(true);
    const interval = setInterval(() => fetchCinema(false), 30_000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <Section id="hobbies" className="space-y-6 pt-4">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-800/80">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-sans flex items-center gap-2">
            <Heart className="w-5 h-5 text-neutral-400" />
            <span>Hobbies & Personal Life</span>
          </h2>
        </div>
      </div>

      {/* Hobby Modules */}
      <div className="grid grid-cols-1 gap-6">
        <AnimeHobbyCard
          animeData={animeData}
          stats={stats}
          profileUrl={profileUrl}
          onOpenModal={() => setAnimeModalOpen(true)}
        />

        {riceData && (
          <RiceHobbyCard
            riceData={riceData}
            onOpenModal={() => setRiceModalOpen(true)}
            showToast={showToast}
          />
        )}

        {musicData && (
          <MusicHobbyCard
            musicData={musicData}
            onOpenModal={() => setMusicModalOpen(true)}
          />
        )}

        {cinemaData && (
          <CinemaHobbyCard
            cinemaData={cinemaData}
            onOpenModal={() => setMovieModalOpen(true)}
          />
        )}
      </div>
    </Section>
  );
};
