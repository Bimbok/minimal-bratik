"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA } from "../lib/portfolio-data";
import { useThemeContext } from "../lib/theme-context";
import { audioEngine } from "../lib/audio";
import { GithubHoverCard } from "./GithubHoverCard";
import { DiscordActivityWidget } from "./DiscordActivityWidget";
import { XIcon, BlueskyIcon, InstagramIcon, YoutubeIcon, RedditIcon, GmailIcon } from "./BrandIcons";
import { Command, Award, FileText } from "lucide-react";
import { GlowButton, LinkButton } from "./ui";

export const HeroSection: React.FC = () => {
  const { setResumeOpen, setCommandPaletteOpen, setCertificationsOpen } = useThemeContext();
  const [discordVisible, setDiscordVisible] = useState(false);
  const [discordStatus, setDiscordStatus] = useState<string | null>(null);

  return (
    <section id="home" className="space-y-6">
      
      {/* Top Rectangular Banner Image (Solo Leveling Wallpaper) with Monochrome Filter & Seamless Gradient */}
      <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden border border-neutral-700/60 shadow-2xl bg-[#0c0d11] group">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/banner.png"
          alt="Solo Leveling Banner"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-top opacity-90 filter grayscale hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        {/* Multi-stage Gradient Blend for Seamless Lower Portion Melting */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#101216] via-[#101216]/75 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
      </div>

      {/* Profile Info Header */}
      <div className="relative px-2 sm:px-4 -mt-20 sm:-mt-24 space-y-4 font-sans z-10">
        
        {/* Avatar & Top Right Commands */}
        <div className="flex items-end justify-between gap-4">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://avatars.githubusercontent.com/u/132834022?v=4"
              alt={PORTFOLIO_DATA.profile.name}
              fetchPriority="high"
              decoding="async"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#101216] shadow-2xl object-cover bg-[#171a20]"
            />
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-sky-400 border-2 border-[#101216]" />

            {/* Discord Custom Status Thought Bubble */}
            <AnimatePresence>
              {discordStatus && (
                <motion.div
                  key="discord-status-bubble"
                  initial={{ opacity: 0, scale: 0.85, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  title={discordStatus}
                  className="absolute left-[calc(100%-8px)] bottom-[calc(100%-26px)] sm:bottom-[calc(100%-30px)] z-20 select-none"
                >
                  <div className="relative flex items-center max-w-[165px] sm:max-w-[260px] px-3 py-1.5 rounded-2xl bg-[#171a20]/95 backdrop-blur-md border border-neutral-600/65 shadow-[0_6px_20px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <span className="text-[11px] font-mono text-neutral-100 leading-snug truncate">
                      {discordStatus}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-1.5 w-2.5 h-2.5 rounded-full bg-[#171a20] border border-neutral-600/65"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-3 -left-0.5 w-1.5 h-1.5 rounded-full bg-[#171a20] border border-neutral-600/65"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick command buttons inside hero */}
          <div className="flex items-center gap-2 text-xs pb-1 font-mono">
            <button
              onClick={() => {
                audioEngine.playKeyClick("down");
                setCommandPaletteOpen(true);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-[#1f232b] border border-neutral-600/80 text-neutral-200 hover:bg-[#292e39] hover:border-neutral-400/80 hover:text-white shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_2px_6px_rgba(0,0,0,0.45)] transition-all flex items-center gap-1.5 cursor-pointer"
              title="Command Menu (Cmd / Ctrl + K)"
            >
              <Command className="w-3.5 h-3.5 text-neutral-300" />
              <span>K</span>
            </button>
          </div>
        </div>

        {/* Name & Title */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] leading-none text-white font-sans">
              {PORTFOLIO_DATA.profile.name}
            </h1>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-800 font-mono font-medium">
              B.Tech IT
            </span>
          </div>
          <p className="text-xs text-neutral-400 font-mono">
            {PORTFOLIO_DATA.profile.role}
          </p>
        </div>

        {/* Bio Paragraph & Bullet Points */}
        <div className="space-y-2 text-xs font-sans leading-relaxed text-neutral-300">
          <p className="font-medium text-neutral-200">
            {PORTFOLIO_DATA.profile.headline}
          </p>

          <ul className="space-y-1.5 text-neutral-400 font-mono text-[11px] pt-1">
            {PORTFOLIO_DATA.profile.bioBullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-neutral-500 font-bold">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 text-xs">
          <GlowButton onClick={() => setCertificationsOpen(true)}>
            <Award className="w-4 h-4 text-black shrink-0" />
            <span>Certifications</span>
          </GlowButton>

          <GlowButton onClick={() => setResumeOpen(true)}>
            <FileText className="w-4 h-4 text-black shrink-0" />
            <span>Resume</span>
          </GlowButton>

          <LinkButton
            variant="default"
            size="lg"
            href={`mailto:${PORTFOLIO_DATA.profile.socials.email}`}
          >
            <GmailIcon className="w-4 h-4 shrink-0" />
            <span>Send an email</span>
          </LinkButton>
        </div>

        {/* Socials + Live Discord Presence (Full-width socials when Discord is idle, matched-height split when active) */}
        <div
          className={`pt-3 border-t border-neutral-800/60 flex flex-col lg:flex-row lg:items-stretch text-xs transition-all duration-500 ease-out ${
            discordVisible ? "gap-4" : "gap-0"
          }`}
        >
          {/* Left: Socials — smoothly transitions from full row to balanced 4 + 4 */}
          <motion.div
            layout="position"
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={`space-y-2 ${
              discordVisible ? "w-full lg:w-1/2 min-w-0" : "w-full"
            }`}
          >
            <div className="text-[11px] text-neutral-400 font-medium">
              Here are my <span className="text-neutral-200 font-bold">socials</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {/* GitHub Hover Card with Original Icon */}
              <div className="w-auto">
                <GithubHoverCard />
              </div>

              {/* X Link with Original X Logo */}
              <LinkButton
                href={PORTFOLIO_DATA.profile.socials.twitter}
                target="_blank"
                rel="noreferrer"
              >
                <XIcon className="w-3.5 h-3.5 text-white shrink-0" />
                <span>X</span>
              </LinkButton>

              {/* LinkedIn Link with Original SkillIcon */}
              <LinkButton
                href={PORTFOLIO_DATA.profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://skillicons.dev/icons?i=linkedin&theme=dark"
                  alt="LinkedIn"
                  width={16}
                  height={16}
                  decoding="async"
                  className="w-4 h-4 object-contain shrink-0"
                />
                <span>LinkedIn</span>
              </LinkButton>

              {/* Bluesky Link */}
              <LinkButton
                href={PORTFOLIO_DATA.profile.socials.bluesky}
                target="_blank"
                rel="noreferrer"
              >
                <BlueskyIcon className="w-3.5 h-3.5 text-[#0285FF] shrink-0" />
                <span>Bluesky</span>
              </LinkButton>

              {/* Instagram Link */}
              <LinkButton
                href={PORTFOLIO_DATA.profile.socials.instagram}
                target="_blank"
                rel="noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://skillicons.dev/icons?i=instagram"
                  alt="Instagram"
                  width={16}
                  height={16}
                  decoding="async"
                  className="w-4 h-4 object-contain shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fallback = e.currentTarget.parentElement?.querySelector(".ig-fallback");
                    if (fallback) (fallback as HTMLElement).classList.remove("hidden");
                  }}
                />
                <InstagramIcon className="w-3.5 h-3.5 text-[#E4405F] shrink-0 ig-fallback hidden" />
                <span>Instagram</span>
              </LinkButton>

              {/* YouTube Link */}
              <LinkButton
                href={PORTFOLIO_DATA.profile.socials.youtube}
                target="_blank"
                rel="noreferrer"
              >
                <YoutubeIcon className="w-3.5 h-3.5 text-[#FF0000] shrink-0" />
                <span>YouTube</span>
              </LinkButton>

              {/* Reddit Link */}
              <LinkButton
                href={PORTFOLIO_DATA.profile.socials.reddit}
                target="_blank"
                rel="noreferrer"
              >
                <RedditIcon className="w-3.5 h-3.5 text-[#FC471E] shrink-0" />
                <span>Reddit</span>
              </LinkButton>
            </div>
          </motion.div>

          {/* Right: Integrated Live Discord Presence Dock (matches socials height, scrolls on multiple activities) */}
          <motion.div
            initial={false}
            animate={
              discordVisible
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: 24, scale: 0.96 }
            }
            transition={{ type: "spring", stiffness: 240, damping: 26, delay: discordVisible ? 0.08 : 0 }}
            className={
              discordVisible
                ? "relative w-full lg:w-1/2 min-w-0 shrink-0"
                : "w-0 h-0 overflow-hidden pointer-events-none shrink-0"
            }
          >
            <div className={discordVisible ? "lg:absolute lg:inset-0 flex flex-col" : ""}>
              <DiscordActivityWidget
                onVisibilityChange={setDiscordVisible}
                onCustomStatusChange={setDiscordStatus}
              />
            </div>
          </motion.div>
        </div>

      </div>

    </section>
  );
};
