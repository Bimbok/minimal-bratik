"use client";

import React, { useEffect } from "react";
import { Command } from "cmdk";
import { PORTFOLIO_DATA } from "../lib/portfolio-data";
import { useThemeContext, SectionId, ThemeMode } from "../lib/theme-context";
import { audioEngine } from "../lib/audio";
import { MyAnimeListIcon, HyprlandIcon } from "./BrandIcons";
import {
  Search,
  Terminal,
  Palette,
  Volume2,
  VolumeX,
  Sparkles,
  Layers,
  Code2,
  Mail,
  Cpu,
  Download,
  FolderGit2,
  Award,
  HelpCircle,
  Play,
  UserPlus,
  Heart,
  Camera,
  Music,
  Clapperboard,
} from "lucide-react";

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActiveSection,
    setSelectedProject,
    setTheme,
    toggleAudio,
    isMuted,
    setResumeOpen,
    setNeofetchOpen,
    setCertificationsOpen,
    setAnimeModalOpen,
    setMusicModalOpen,
    setMovieModalOpen,
    setRiceModalOpen,
    setKeyboardHelpOpen,
    setMatrixRainActive,
    showToast,
  } = useThemeContext();

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    if (commandPaletteOpen) {
      if (lenis) lenis.stop();
      document.body.style.overflow = "hidden";
    }
    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    };
  }, [commandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const handleSelectSection = (id: SectionId) => {
    setActiveSection(id);
    setCommandPaletteOpen(false);
    audioEngine.playKeyClick("enter");
    const elem = document.getElementById(id);
    if (elem) {
      const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement, opts: object) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(elem, { duration: 1.5, offset: -20 });
      } else {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleSelectTheme = (t: ThemeMode) => {
    setTheme(t);
    setCommandPaletteOpen(false);
    showToast(`Switched theme to ${t.toUpperCase()}`);
  };

  const handleDownloadVCard = () => {
    setCommandPaletteOpen(false);
    const vcardContent = `BEGIN:VCARD
VERSION:3.0
FN:Bratik Mukherjee
N:Mukherjee;Bratik;;;
NICKNAME:Bimbok
TITLE:Full Stack & Software Developer — System Architect
EMAIL;TYPE=INTERNET,HOME:bimbokmkj@gmail.com
TEL;TYPE=CELL,VOICE:+919883593295
URL:https://bratikmkj.vercel.app
URL;TYPE=GitHub:https://github.com/Bimbok
URL;TYPE=LinkedIn:https://linkedin.com/in/bimbok
URL;TYPE=Bluesky:https://bsky.app/profile/bimbok.bsky.social
URL;TYPE=Instagram:https://www.instagram.com/bimbokmkj/
URL;TYPE=YouTube:https://youtube.com/@bimbokmkj
URL;TYPE=Reddit:https://www.reddit.com/user/bim_bok/
ADR;TYPE=HOME:;;West Bengal;India;;;
NOTE:Full Stack & Software Developer specializing in C++, Go, Python, React 19, and Linux Systems.
END:VCARD`;

    const blob = new Blob([vcardContent], { type: "text/vcard;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Bratik_Mukherjee.vcf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    audioEngine.playChime();
    showToast("Downloaded Bratik Mukherjee vCard (.vcf)!");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150 font-mono">
      <div
        className="fixed inset-0"
        onClick={() => setCommandPaletteOpen(false)}
      />

      <div className="relative w-full max-w-xl rounded-xl bg-[#0e0f12] border border-neutral-700 shadow-2xl overflow-hidden z-10 text-xs text-neutral-200">
        <Command label="Command Palette" className="w-full">
          
          {/* Input Header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800 bg-neutral-950">
            <Search className="w-4 h-4 text-white shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Search projects (Fyzenor, AVIS, NyayaConnect...), sections, or commands..."
              className="w-full bg-transparent text-white focus:outline-none placeholder:text-neutral-500 text-xs font-mono"
            />
            <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[10px] text-neutral-400">
              ESC
            </kbd>
          </div>

          {/* Command Options List with data-lenis-prevent */}
          <Command.List data-lenis-prevent className="max-h-80 overflow-y-auto overscroll-contain p-2 space-y-1">
            <Command.Empty className="p-4 text-center text-neutral-500">
              No matching commands found.
            </Command.Empty>

            {/* Navigation Group */}
            <Command.Group heading="Navigate Sections" className="text-[10px] uppercase font-bold text-neutral-500 px-2 py-1">
              <Command.Item
                onSelect={() => handleSelectSection("home")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-neutral-300" />
                  <span>Home <span className="text-neutral-400 font-normal">— Overview & Bio</span></span>
                </div>
                <kbd className="text-[10px] text-neutral-500">1</kbd>
              </Command.Item>

              <Command.Item
                onSelect={() => handleSelectSection("skills")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-neutral-300" />
                  <span>Skills <span className="text-neutral-400 font-normal">— Tech Stack & Tools</span></span>
                </div>
                <kbd className="text-[10px] text-neutral-500">2</kbd>
              </Command.Item>

              <Command.Item
                onSelect={() => handleSelectSection("projects")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-neutral-300" />
                  <span>Projects <span className="text-neutral-400 font-normal">— {PORTFOLIO_DATA.projects.length} Repositories</span></span>
                </div>
                <kbd className="text-[10px] text-neutral-500">3</kbd>
              </Command.Item>

              <Command.Item
                onSelect={() => handleSelectSection("hobbies")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-neutral-300" />
                  <span>Hobbies <span className="text-neutral-400 font-normal">— Anime, Rice, Music & Cinema</span></span>
                </div>
                <kbd className="text-[10px] text-neutral-500">4</kbd>
              </Command.Item>

              <Command.Item
                onSelect={() => handleSelectSection("gallery")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-neutral-300" />
                  <span>Gallery <span className="text-neutral-400 font-normal">— Portraits, Keynotes & Talks</span></span>
                </div>
                <kbd className="text-[10px] text-neutral-500">5</kbd>
              </Command.Item>

              <Command.Item
                onSelect={() => handleSelectSection("contact")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-neutral-300" />
                  <span>Contact <span className="text-neutral-400 font-normal">— Email, Phone & Links</span></span>
                </div>
                <kbd className="text-[10px] text-neutral-500">6</kbd>
              </Command.Item>
            </Command.Group>

            {/* Projects & Repositories Group */}
            <Command.Group heading={`Projects & Repositories (${PORTFOLIO_DATA.projects.length} Total)`} className="text-[10px] uppercase font-bold text-neutral-500 px-2 py-1 mt-2">
              {PORTFOLIO_DATA.projects.map((proj) => (
                <Command.Item
                  key={proj.id}
                  onSelect={() => {
                    setCommandPaletteOpen(false);
                    setSelectedProject(proj);
                    audioEngine.playKeyClick("enter");
                  }}
                  className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    {proj.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={proj.logoUrl} alt="" className="w-4 h-4 rounded-full object-cover shrink-0 border border-neutral-800" />
                    ) : proj.imagePath ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={proj.imagePath} alt="" className="w-4 h-4 rounded object-cover shrink-0 border border-neutral-800" />
                    ) : (
                      <FolderGit2 className="w-4 h-4 text-neutral-400 shrink-0" />
                    )}
                    <span className="font-bold text-white whitespace-nowrap">{proj.title}</span>
                    <span className="text-neutral-400 text-[11px] truncate hidden sm:inline">— {proj.tagline}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {proj.videoUrl && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-950/80 border border-red-800 text-red-300 font-mono flex items-center gap-1">
                        <Play className="w-2 h-2 fill-current" /> Video
                      </span>
                    )}
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono">
                      {proj.status}
                    </span>
                  </div>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Actions & System Group */}
            <Command.Group heading="Quick Actions" className="text-[10px] uppercase font-bold text-neutral-500 px-2 py-1 mt-2">
              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setResumeOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-neutral-300" />
                  <span>Resume <span className="text-neutral-400 font-normal">— View & Switch Developer Resumes</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setAnimeModalOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <MyAnimeListIcon className="w-4 h-4 text-[#2E51A2]" />
                  <span>Anime Watchlist <span className="text-neutral-400 font-normal">— MyAnimeList Profile</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setMusicModalOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-[#eb743b]" />
                  <span>Music Vault <span className="text-neutral-400 font-normal">— ListenBrainz Scrobbles</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setMovieModalOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Clapperboard className="w-4 h-4 text-[#7349CC]" />
                  <span>Cinema & TV <span className="text-neutral-400 font-normal">— Trakt.tv Watchlist</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setRiceModalOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <HyprlandIcon className="w-4 h-4 text-[#58E1FF]" />
                  <span>Hyprland Rice <span className="text-neutral-400 font-normal">— Gallery & Dotfiles</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setCertificationsOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-neutral-300" />
                  <span>Certificates <span className="text-neutral-400 font-normal">{"— SIH '25, AWS AI Bharat, Cisco & Udemy"}</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setNeofetchOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-neutral-300" />
                  <span>System Specs <span className="text-neutral-400 font-normal">— Workstation & Setup</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setKeyboardHelpOpen(true);
                  audioEngine.playKeyClick("enter");
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-neutral-300" />
                  <span>Keyboard Shortcuts <span className="text-neutral-400 font-normal">— Keymaps & Quick Help</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={handleDownloadVCard}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-neutral-300" />
                  <span>Download Contact Card <span className="text-neutral-400 font-normal">— Bratik Mukherjee (.vcf)</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setCommandPaletteOpen(false);
                  setMatrixRainActive((prev) => !prev);
                  audioEngine.playChime();
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-neutral-300" />
                  <span>Toggle Matrix Rain <span className="text-neutral-400 font-normal">— Background Canvas</span></span>
                </div>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  toggleAudio();
                  setCommandPaletteOpen(false);
                }}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  {isMuted ? <VolumeX className="w-4 h-4 text-neutral-400" /> : <Volume2 className="w-4 h-4 text-white" />}
                  <span>{isMuted ? "Unmute Key Click Sounds" : "Mute Key Click Sounds"}</span>
                </div>
              </Command.Item>
            </Command.Group>

            {/* Themes Group */}
            <Command.Group heading="Themes" className="text-[10px] uppercase font-bold text-neutral-500 px-2 py-1 mt-2">
              <Command.Item
                onSelect={() => handleSelectTheme("dark")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-white" />
                  <span>Dark Theme <span className="text-neutral-400 font-normal">— Deep Monochrome Default</span></span>
                </div>
              </Command.Item>
              <Command.Item
                onSelect={() => handleSelectTheme("gruvbox")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-amber-400" />
                  <span>Gruvbox Theme <span className="text-neutral-400 font-normal">— Retro Warm Dark</span></span>
                </div>
              </Command.Item>
              <Command.Item
                onSelect={() => handleSelectTheme("crt")}
                className="flex items-center justify-between p-2.5 rounded-md hover:bg-neutral-800 text-neutral-200 cursor-pointer aria-selected:bg-neutral-800 aria-selected:text-white"
              >
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-emerald-400" />
                  <span>CRT Theme <span className="text-neutral-400 font-normal">— Phosphor Scanlines</span></span>
                </div>
              </Command.Item>
            </Command.Group>

          </Command.List>

        </Command>
      </div>
    </div>
  );
};
