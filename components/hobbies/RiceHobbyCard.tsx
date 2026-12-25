"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink, FolderGit2 } from "lucide-react";
import { LinuxRiceData } from "../../lib/portfolio-data";
import { audioEngine } from "../../lib/audio";
import { HyprlandIcon } from "../BrandIcons";
import { HobbyCardShell, HobbyCardFooter } from "./HobbyCard";

interface RiceHobbyCardProps {
  riceData: LinuxRiceData;
  onOpenModal: () => void;
  showToast: (msg: string) => void;
}

export const RiceHobbyCard: React.FC<RiceHobbyCardProps> = ({
  riceData,
  onOpenModal,
  showToast,
}) => {
  const [copiedDotfile, setCopiedDotfile] = useState<string | null>(null);

  return (
    <HobbyCardShell
      accentViaClassName="via-[#58E1FF] opacity-50 group-hover:opacity-100"
      iconBoxClassName="group-hover:border-[#58E1FF]/40"
      icon={<HyprlandIcon className="w-5.5 h-5.5 text-[#58E1FF]" />}
      title="Linux & Hyprland Rice Showcase"
      badgeLabel="Hobby 02"
      subtitle="Customized Arch Linux Wayland desktop featuring Quickshell Tide-island dynamic island & modular dotfiles."
      headerAction={
        (riceData.playlistUrl || riceData.videoUrl) ? (
          <a
            href={riceData.playlistUrl || riceData.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              audioEngine.playKeyClick("enter");
            }}
            className="h-8 inline-flex items-center gap-1.5 px-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-xs font-semibold text-neutral-300 hover:text-white transition-all shadow-sm group/ytlink shrink-0"
            title="Watch Rice Playlist on YouTube"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/youtube.svg"
              alt="YouTube"
              width={16}
              height={12}
              loading="lazy"
              decoding="async"
              className="w-4 h-3 object-contain shrink-0"
            />
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3 text-neutral-400 group-hover/ytlink:text-white transition-colors" />
          </a>
        ) : undefined
      }
    >
      {/* Rice Specs Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4 p-2.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 text-center font-mono">
        <div className="px-2 py-1">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Compositor</div>
          <div className="text-xs sm:text-sm font-bold text-[#58E1FF] mt-0.5">Hyprland</div>
        </div>
        <div className="px-2 py-1 border-l border-neutral-800/80">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Dynamic Island</div>
          <div className="text-xs sm:text-sm font-bold text-amber-400 mt-0.5" title="Quickshell Tide-Island">
            Tide-Island
          </div>
        </div>
        <div className="px-2 py-1 border-t sm:border-t-0 border-neutral-800/80 sm:border-l">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Terminal</div>
          <div className="text-xs sm:text-sm font-bold text-white mt-0.5">Kitty & Ghostty</div>
        </div>
        <div className="px-2 py-1 border-t sm:border-t-0 border-l border-neutral-800/80">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Editor</div>
          <div className="text-xs sm:text-sm font-bold text-white mt-0.5">Neovim (Lua)</div>
        </div>
        <div className="px-2 py-1 border-t sm:border-t-0 border-neutral-800/80 sm:border-l col-span-2 sm:col-span-1">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">File Manager</div>
          <div className="text-xs sm:text-sm font-bold text-sky-400 mt-0.5">Fyzenor (C++)</div>
        </div>
      </div>

      {/* Interactive Screenshot Showcase Box */}
      <div
        onClick={() => {
          audioEngine.playKeyClick("down");
          onOpenModal();
        }}
        className="relative rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-all cursor-pointer group/shot"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={riceData.screenshots[0]?.imagePath || "/rice/2026-09-26-200554_hyprshot.png"}
          alt="Hyprland Rice Preview"
          loading="lazy"
          decoding="async"
          className="w-full h-48 sm:h-64 object-cover object-top group-hover/shot:scale-[1.02] transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-3.5 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="px-2 py-0.5 rounded bg-black/85 border border-neutral-700 text-[10px] font-mono text-white shrink-0">
                  {riceData.screenshots.length} Screenshots
                </span>
                <span className="text-xs sm:text-sm font-bold text-white font-sans">
                  {riceData.screenshots[0]?.title}
                </span>
              </div>
              <p className="text-[11px] text-neutral-300 font-sans mt-1 line-clamp-1">
                {riceData.screenshots[0]?.description}
              </p>
            </div>

            <span className="self-start sm:self-auto px-2.5 sm:px-3 py-1 rounded-lg bg-white text-black text-[11px] sm:text-xs font-bold font-mono shrink-0 shadow-lg flex items-center gap-1">
              <span>Explore Gallery</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Modular Dotfile Repositories Grid */}
      <div className="mt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-2.5">
          <span className="flex items-center gap-1.5">
            <FolderGit2 className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span>Modular Dotfiles ({riceData.dotfiles.length} Repositories)</span>
          </span>
          <span className="text-neutral-400 text-[9px] sm:text-[10px]">
            One-click copy clone command
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {riceData.dotfiles.map((dot) => (
            <div
              key={dot.name}
              className="p-2.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 hover:border-neutral-500/70 transition-all flex items-center justify-between gap-2 group/dot"
            >
              <div className="min-w-0 flex-1">
                <a
                  href={dot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.playKeyClick("enter");
                  }}
                  className="text-xs font-bold text-white font-mono hover:underline flex items-center gap-1 truncate"
                >
                  <span className="truncate">~/.config/{dot.name}</span>
                  <ExternalLink className="w-2.5 h-2.5 text-neutral-400 inline shrink-0" />
                </a>
                <span className="text-[10px] text-neutral-400 font-mono block truncate">
                  {dot.category}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard.writeText(dot.cloneCmd);
                  audioEngine.playKeyClick("enter");
                  setCopiedDotfile(dot.name);
                  showToast(`Copied: ${dot.cloneCmd}`);
                  setTimeout(() => setCopiedDotfile(null), 2500);
                }}
                className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors shrink-0 cursor-pointer"
                title={`Copy: ${dot.cloneCmd}`}
              >
                {copiedDotfile === dot.name ? (
                  <Check className="w-3 h-3 text-sky-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      <HobbyCardFooter
        summary={
          <>
            <span className="text-white font-semibold">Arch Linux + Hyprland Rice</span>
            <span>•</span>
            <span>All configs hosted on GitHub</span>
          </>
        }
        actionLabel="Open Rice Lightbox"
        onAction={onOpenModal}
        profileUrl={`https://github.com/${riceData.githubUser}?tab=repositories`}
        profileLabel="All Dotfiles on GitHub"
        profileIcon={<HyprlandIcon className="w-3.5 h-3.5 text-[#58E1FF]" />}
      />
    </HobbyCardShell>
  );
};
