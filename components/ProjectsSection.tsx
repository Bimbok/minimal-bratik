"use client";

import React, { useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../lib/portfolio-data";
import { useThemeContext } from "../lib/theme-context";
import { audioEngine } from "../lib/audio";
import {
  ArrowUpRight,
  Pin,
  Code2,
  FolderGit2,
  ChevronLeft,
  ChevronRight,
  Play,
  GraduationCap,
} from "lucide-react";
import { ProjectGithubHoverCard } from "./ProjectGithubHoverCard";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeader, Button, TabNavigation } from "./ui";

const PAGE_SIZE = 4;

export const ProjectsSection: React.FC = () => {
  const { setSelectedProject } = useThemeContext();
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showPagerHint, setShowPagerHint] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const projects = PORTFOLIO_DATA.projects;
  const totalPages = Math.ceil(projects.length / PAGE_SIZE);
  const startIdx = page * PAGE_SIZE;
  const visibleProjects = projects.slice(startIdx, startIdx + PAGE_SIZE);
  const endIdx = Math.min(startIdx + PAGE_SIZE, projects.length);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, nextPage));
    if (clamped === page) return;
    setDirection(clamped > page ? 1 : -1);
    setPage(clamped);
    audioEngine.playKeyClick("down");
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0 && page < totalPages - 1) goToPage(page + 1);
      else if (delta > 0 && page > 0) goToPage(page - 1);
    }
  };

  const pageTabs = Array.from({ length: totalPages }, (_, idx) => ({
    id: String(idx),
    label: String(idx + 1),
  }));

  return (
    <Section id="projects" className="space-y-5">
      {/* Section Header */}
      <SectionHeader
        title="Projects"
        icon={<FolderGit2 className="w-5 h-5 text-neutral-300" />}
        badge={`${projects.length} Total`}
        subtitle="Hover cards to zoom & view live GitHub stats"
      />

      {/* Horizontal Sliding 2x2 Grid */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative"
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono"
          >
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="p-3.5 rounded-2xl bg-[#171a20] border border-neutral-700/55 hover:bg-[#1c2028] hover:border-neutral-600/80 hover:shadow-xl hover:shadow-black/50 transition-all duration-300 flex flex-col justify-between space-y-3 group overflow-hidden"
              >
                {/* Top Preview Image Container */}
                <div
                  className="h-44 sm:h-52 w-full rounded-xl overflow-hidden border border-neutral-700/50 bg-[#0b0c10] relative group/img cursor-pointer"
                  onClick={() => {
                    audioEngine.playKeyClick("down");
                    setSelectedProject(project);
                  }}
                >
                  {project.imagePath ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.imagePath}
                      alt={project.title}
                      loading={page === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover/img:scale-110 group-hover/img:brightness-110 transition-transform duration-500 ease-out filter contrast-105"
                    />
                  ) : (
                    <div className="w-full h-full p-4 bg-[#090a0c] text-neutral-300 font-mono text-[11px] flex flex-col justify-between group-hover/img:scale-105 transition-transform duration-500">
                      <div className="flex items-center justify-between text-neutral-400 text-[10px] border-b border-neutral-800 pb-2">
                        <span className="flex items-center gap-1.5 text-neutral-300 font-semibold">
                          <Code2 className="w-3.5 h-3.5" />
                          {project.title} Console
                        </span>
                        <span>{project.tech[0]} Architecture</span>
                      </div>
                      <div className="space-y-1 text-neutral-400 py-2 leading-relaxed">
                        <div className="text-neutral-300 font-bold">{"//"} {project.title} Execution Context</div>
                        <div><span className="text-neutral-400">fn</span> <span className="text-white">init</span>() &#123;</div>
                        <div className="pl-4"><span className="text-neutral-400">val</span> status = <span className="text-neutral-200">&quot;OK&quot;</span>;</div>
                        <div className="pl-4"><span className="text-neutral-300">println</span>(<span className="text-neutral-200">&quot;Ready: &quot;</span> + status);</div>
                        <div>&#125;</div>
                      </div>
                      <div className="text-[10px] text-neutral-400 border-t border-neutral-800 pt-1.5 flex items-center justify-between">
                        <span>$ {project.id} --status</span>
                        <span className="text-neutral-200 font-bold">Status: OK</span>
                      </div>
                    </div>
                  )}

                  {/* Hover Glare Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover/img:opacity-20 transition-opacity duration-300 pointer-events-none" />

                  {/* Top-left Demo Badge */}
                  {project.videoUrl && (
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
                      <div className="px-2 py-0.5 rounded-lg bg-red-600/95 text-white text-[10px] flex items-center gap-1 font-mono font-bold shadow-md shadow-red-950/60">
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>Demo</span>
                      </div>
                    </div>
                  )}

                  {/* Bottom-left Highlight Badge */}
                  {project.badge && (
                    <div className="absolute bottom-2.5 left-2.5 z-10">
                      <div className="px-2.5 py-1 rounded-lg bg-white border border-white/90 text-neutral-950 text-[10px] tracking-wide flex items-center gap-1.5 font-mono font-extrabold shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                        <GraduationCap className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                        <span>{project.badge}</span>
                      </div>
                    </div>
                  )}

                  {/* Pin Icon overlay */}
                  <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/80 border border-neutral-700/60 text-neutral-400 group-hover/img:text-white group-hover/img:scale-110 transition-all">
                    <Pin className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Project Details Below Image */}
                <div className="space-y-2 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      onClick={() => {
                        audioEngine.playKeyClick("down");
                        setSelectedProject(project);
                      }}
                      className="text-base font-bold text-neutral-100 group-hover:text-white transition-colors font-sans cursor-pointer flex items-center gap-2"
                    >
                      {project.logoUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={project.logoUrl}
                          alt={`${project.title} logo`}
                          width={20}
                          height={20}
                          loading="lazy"
                          decoding="async"
                          className="w-5 h-5 rounded-full object-cover border border-neutral-800 shrink-0 group-hover:scale-110 transition-transform"
                        />
                      )}
                      <span>{project.title}</span>
                    </h3>

                    <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-neutral-950 border border-neutral-800 text-[10px] font-mono text-neutral-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                      <span>{project.status}</span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-400 group-hover:text-neutral-300 transition-colors leading-relaxed font-sans line-clamp-2">
                    {project.tagline}
                  </p>

                  <div className="flex items-center justify-between text-xs pt-2.5 border-t border-neutral-800/60">
                    <div className="flex items-center gap-1.5">
                      {project.techIcons?.map((icon) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={icon}
                          src={`https://skillicons.dev/icons?i=${icon}&theme=dark`}
                          alt={icon}
                          width={16}
                          height={16}
                          loading="lazy"
                          decoding="async"
                          className="w-4 h-4 object-contain rounded-xs opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all"
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <ProjectGithubHoverCard repoPath={project.repoPath} />

                      <button
                        onClick={() => {
                          audioEngine.playKeyClick("down");
                          setSelectedProject(project);
                        }}
                        className="text-neutral-300 hover:text-white transition-colors font-medium text-[11px] flex items-center gap-1 font-sans group/btn cursor-pointer"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Horizontal Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 font-mono">
          <span className="text-[11px] text-neutral-400">
            Showing <span className="text-neutral-200 font-semibold">{startIdx + 1}–{endIdx}</span> of{" "}
            <span className="text-neutral-200 font-semibold">{projects.length}</span> projects
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 0}
              onClick={() => goToPage(page - 1)}
              aria-label="Previous projects page"
              className="p-2 rounded-xl bg-neutral-950/80 border-neutral-800 hover:border-neutral-600 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <TabNavigation
              layoutId="projects-page-tabs"
              size="sm"
              tabs={pageTabs}
              activeTab={String(page)}
              playSound={false}
              onGlowChange={setShowPagerHint}
              onChange={(id) => goToPage(Number(id))}
              className="w-auto"
            />

            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages - 1}
              onClick={() => goToPage(page + 1)}
              aria-label="Next projects page"
              className="p-2 rounded-xl bg-neutral-950/80 border-neutral-800 hover:border-neutral-600 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <motion.span
                className="inline-flex"
                animate={showPagerHint ? { x: [0, 2.5, 0, 2.5, 0] } : { x: 0 }}
                transition={{ duration: 1.4, delay: 0.35, ease: "easeInOut" }}
              >
                <ChevronRight className="w-4 h-4" />
              </motion.span>
            </Button>
          </div>
        </div>
      )}
    </Section>
  );
};
