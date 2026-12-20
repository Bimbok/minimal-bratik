"use client";

import React, { useRef, useState } from "react";
import { useModalLenis } from "../lib/use-modal-lenis";
import { useThemeContext } from "../lib/theme-context";
import { audioEngine } from "../lib/audio";
import { Modal, Badge, LinkButton } from "./ui";
import { ExternalLink, Cpu, Check, Copy, Play, Layers, GraduationCap } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

export const ProjectDetailModal: React.FC = () => {
  const { selectedProject, setSelectedProject, showToast } = useThemeContext();
  const [copiedCmd, setCopiedCmd] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useModalLenis(wrapperRef, contentRef, {
    enabled: Boolean(selectedProject),
    wheelMultiplier: 0.8,
  });

  if (!selectedProject) return null;

  const hasEcosystem = Boolean(
    selectedProject.ecosystemRepos && selectedProject.ecosystemRepos.length > 0
  );
  const gitCloneCmd = `git clone ${selectedProject.cloneUrl || `${selectedProject.githubUrl}.git`}`;

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(gitCloneCmd);
    setCopiedCmd(true);
    audioEngine.playKeyClick("enter");
    showToast("Git clone command copied to clipboard!");
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <Modal
      isOpen={Boolean(selectedProject)}
      onClose={() => setSelectedProject(null)}
      maxWidth="2xl"
      className="bg-[#0e0f12] border-neutral-700 text-neutral-200 max-h-[85vh]"
      bodyClassName="p-0 overflow-hidden flex flex-col"
      icon={
        selectedProject.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={selectedProject.logoUrl}
            alt={`${selectedProject.title} logo`}
            className="w-6 h-6 rounded-full object-cover border border-neutral-800 shrink-0"
          />
        ) : undefined
      }
      title={
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-extrabold text-base text-white font-sans tracking-tight truncate">
            {selectedProject.title}
          </span>
          <Badge
            variant="subtle"
            className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-md bg-neutral-900 text-neutral-300 border-neutral-800 shrink-0"
          >
            {selectedProject.status}
          </Badge>
          {selectedProject.badge && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-cyan-950/60 text-cyan-200 border border-cyan-500/30 shrink-0">
              <GraduationCap className="w-3 h-3 text-cyan-300" />
              <span>{selectedProject.badge}</span>
            </span>
          )}
        </div>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-neutral-400 font-mono">
            {hasEcosystem ? "Org" : "Repo Path"}:{" "}
            <span className="text-white font-bold">
              {hasEcosystem
                ? selectedProject.githubUrl.replace("https://github.com/", "")
                : selectedProject.repoPath}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {selectedProject.videoUrl && (
              <a
                href={selectedProject.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-red-600/90 hover:bg-red-500 text-white font-bold transition-all flex items-center gap-1.5 shadow-md shadow-red-950/40"
              >
                <Play className="w-3.5 h-3.5 fill-current text-white" />
                <span>YouTube Demo</span>
              </a>
            )}

            <LinkButton
              variant="secondary"
              size="md"
              href={selectedProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="gap-2 font-bold"
            >
              <GithubIcon className="w-4 h-4 text-white" />
              <span>
                {hasEcosystem
                  ? "GitHub Org"
                  : selectedProject.secondaryGithubUrl
                  ? "Main Repo"
                  : "GitHub Repo"}
              </span>
            </LinkButton>

            {selectedProject.secondaryGithubUrl && (
              <LinkButton
                variant="secondary"
                size="sm"
                href={selectedProject.secondaryGithubUrl}
                target="_blank"
                rel="noreferrer"
                className="gap-2 text-xs text-neutral-300 font-medium py-1.5 px-3"
              >
                <GithubIcon className="w-3.5 h-3.5 text-neutral-300" />
                <span>{selectedProject.secondaryRepoLabel || "Secondary Repo"}</span>
              </LinkButton>
            )}

            {selectedProject.docsUrl && selectedProject.docsUrl !== selectedProject.liveUrl && (
              <LinkButton
                variant="secondary"
                size="sm"
                href={selectedProject.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="gap-2 text-xs text-neutral-300 font-medium py-1.5 px-3"
              >
                <ExternalLink className="w-3.5 h-3.5 text-neutral-300" />
                <span>Documentation</span>
              </LinkButton>
            )}

            {selectedProject.liveUrl && (
              <LinkButton
                variant="primary"
                size="md"
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="gap-2 font-extrabold"
              >
                <ExternalLink className="w-3.5 h-3.5 text-black" />
                <span>Live Demo</span>
              </LinkButton>
            )}
          </div>
        </div>
      }
    >
      <div
        ref={wrapperRef}
        data-lenis-prevent
        className="p-5 sm:p-6 flex-1 overflow-y-auto overscroll-contain bg-[#08090b] text-xs"
      >
        <div ref={contentRef} className="space-y-5">
          {/* Tagline */}
          <p className="text-sm sm:text-base font-extrabold text-white leading-snug font-sans tracking-tight">
            {selectedProject.tagline}
          </p>

          {/* Description */}
          <p className="text-xs text-neutral-300 leading-relaxed font-sans font-normal">
            {selectedProject.description}
          </p>

          {/* Embedded YouTube Demo Video (if available) */}
          {selectedProject.youtubeId && (
            <div className="space-y-2 pt-1">
              <div className="font-bold text-[11px] text-neutral-400 uppercase tracking-wider flex items-center gap-2 font-mono">
                <Play className="w-3.5 h-3.5 text-red-500 fill-current" />
                <span>Video Demonstration</span>
              </div>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-neutral-800 bg-black shadow-lg">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selectedProject.youtubeId}?rel=0`}
                  title={`${selectedProject.title} Demo Video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          )}

          {/* Architecture Highlights */}
          <div className="space-y-2.5 pt-1">
            <div className="font-bold text-[11px] text-neutral-400 uppercase tracking-wider flex items-center gap-2 font-mono">
              <Cpu className="w-4 h-4 text-white" />
              <span>Architecture & Technical Highlights</span>
            </div>
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800/80 space-y-2.5 shadow-inner">
              {selectedProject.architecture.map((arch, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs font-sans text-neutral-200">
                  <span className="text-neutral-500 font-bold">•</span>
                  <span className="leading-relaxed">{arch}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ecosystem Repositories (for multi-repo org projects) */}
          {selectedProject.ecosystemRepos && selectedProject.ecosystemRepos.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <div className="font-bold text-[11px] text-neutral-400 uppercase tracking-wider flex items-center gap-2 font-mono">
                <Layers className="w-4 h-4 text-white" />
                <span>Ecosystem Repositories ({selectedProject.ecosystemRepos.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.ecosystemRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800/80 hover:border-neutral-600 transition-colors flex items-start justify-between gap-2 group/repo"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white font-mono truncate group-hover/repo:text-cyan-300 transition-colors">
                        {repo.name}
                      </div>
                      <div className="text-[11px] text-neutral-400 font-sans mt-0.5 line-clamp-1">
                        {repo.role}
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover/repo:text-white shrink-0 mt-0.5 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Clone Command Box */}
          <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between shadow-inner">
            <code className="text-white text-[11px] truncate mr-2 font-mono font-bold">
              $ {gitCloneCmd}
            </code>
            <button
              onClick={handleCopyCmd}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors shrink-0"
              title="Copy clone command"
            >
              {copiedCmd ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {selectedProject.tech.map((t) => (
              <Badge
                key={t}
                variant="subtle"
                className="px-2.5 py-1 rounded-md text-[10px] bg-neutral-900 text-neutral-300 border-neutral-800"
              >
                #{t}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
