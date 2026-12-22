"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useGlobalShortcuts } from "../lib/use-global-shortcuts";
import { SmoothScrollProvider } from "../components/SmoothScrollProvider";
import { HeroSection } from "../components/HeroSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { GithubHeatmap } from "../components/GithubHeatmap";
import { SkillsSection } from "../components/SkillsSection";
import { HobbySection } from "../components/HobbySection";
import { GallerySection } from "../components/GallerySection";
import { ContactSection } from "../components/ContactSection";
import { IconNavSidebar } from "../components/IconNavSidebar";
import { StatusBar } from "../components/StatusBar";
import { ToastNotification } from "../components/ToastNotification";
import { FloatingScrollButtons } from "../components/FloatingScrollButtons";
import { WinterSnowfall } from "../components/WinterSnowfall";

// Lazy-load closed-by-default modals & command overlays to slim initial JS payload
const CommandPalette = dynamic(
  () => import("../components/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);
const VimCommandPrompt = dynamic(
  () => import("../components/VimCommandPrompt").then((m) => m.VimCommandPrompt),
  { ssr: false }
);
const NeofetchModal = dynamic(
  () => import("../components/NeofetchModal").then((m) => m.NeofetchModal),
  { ssr: false }
);
const ResumeModal = dynamic(
  () => import("../components/ResumeModal").then((m) => m.ResumeModal),
  { ssr: false }
);
const CertificationsModal = dynamic(
  () => import("../components/CertificationsModal").then((m) => m.CertificationsModal),
  { ssr: false }
);
const AnimeDetailModal = dynamic(
  () => import("../components/AnimeDetailModal").then((m) => m.AnimeDetailModal),
  { ssr: false }
);
const RiceDetailModal = dynamic(
  () => import("../components/RiceDetailModal").then((m) => m.RiceDetailModal),
  { ssr: false }
);
const MusicDetailModal = dynamic(
  () => import("../components/MusicDetailModal").then((m) => m.MusicDetailModal),
  { ssr: false }
);
const MovieDetailModal = dynamic(
  () => import("../components/MovieDetailModal").then((m) => m.MovieDetailModal),
  { ssr: false }
);
const KeyboardHelpModal = dynamic(
  () => import("../components/KeyboardHelpModal").then((m) => m.KeyboardHelpModal),
  { ssr: false }
);
const ProjectDetailModal = dynamic(
  () => import("../components/ProjectDetailModal").then((m) => m.ProjectDetailModal),
  { ssr: false }
);

export default function Home() {
  // Register global Vim keybindings & shortcuts
  useGlobalShortcuts();

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#020203] text-neutral-200 relative pb-20 selection:bg-white selection:text-black">
        
        {/* Subtle Winter Ambient Snowfall (Dec–Feb only, behind main card) */}
        <WinterSnowfall />

        {/* Fixed Vertical Icon Navigation Dock (Pinned on left viewport) */}
        <IconNavSidebar />

        {/* Main Centered Window Container */}
        <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-6 sm:pt-10 pb-8 relative z-10">
          
          {/* Minimal Window Frame with Clear Elevation */}
          <div className="rounded-2xl border border-neutral-700/60 bg-[#101216]/95 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_28px_80px_rgba(0,0,0,0.9)] backdrop-blur-xl p-4 sm:p-7 relative overflow-hidden">
            
            {/* Subtle Dotted Background Grid Lines */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.03]"
              style={{
                backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            {/* Main Content Column */}
            <main className="relative z-10 space-y-8">
              <HeroSection />
              <ExperienceSection />
              <ProjectsSection />
              <GithubHeatmap />
              <SkillsSection />
              <HobbySection />
              <GallerySection />
              <ContactSection />
            </main>

          </div>

        </div>

        {/* Sticky Bottom Neovim Status Bar */}
        <StatusBar />

        {/* Lazy-loaded Modals & Overlays */}
        <CommandPalette />
        <VimCommandPrompt />
        <NeofetchModal />
        <ResumeModal />
        <CertificationsModal />
        <AnimeDetailModal />
        <RiceDetailModal />
        <MusicDetailModal />
        <MovieDetailModal />
        <KeyboardHelpModal />
        <ProjectDetailModal />
        <ToastNotification />
        <FloatingScrollButtons />

      </div>
    </SmoothScrollProvider>
  );
}
