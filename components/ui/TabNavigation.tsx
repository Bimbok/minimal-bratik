"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { audioEngine } from "../../lib/audio";
import { cn } from "../../lib/utils";

export interface TabItem<T extends string = string> {
  id: T;
  label?: React.ReactNode;
  icon?: React.ReactNode | ((isActive: boolean) => React.ReactNode);
  count?: number | string;
  badge?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export interface TabNavigationProps<T extends string = string> {
  tabs: TabItem<T>[];
  activeTab: T;
  onChange: (tabId: T) => void;
  layoutId?: string;
  size?: "sm" | "md";
  className?: string;
  tabClassName?: string;
  playSound?: boolean;
  showGlowHint?: boolean;
  onGlowChange?: (active: boolean) => void;
}

export function TabNavigation<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  layoutId,
  size = "sm",
  className,
  tabClassName,
  playSound = true,
  showGlowHint = true,
  onGlowChange,
}: TabNavigationProps<T>) {
  const generatedId = useId();
  const activeLayoutId = layoutId || `tab-indicator-${generatedId}`;

  const tablistRef = useRef<HTMLDivElement>(null);
  const hasTriggeredGlow = useRef(false);
  const [isGlowing, setIsGlowing] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const visibleGlow = showGlowHint && tabs.length > 1 && isGlowing && !hasInteracted;

  useEffect(() => {
    onGlowChange?.(visibleGlow);
  }, [visibleGlow, onGlowChange]);

  // One-time subtle monochrome glow when the tab bar first enters the viewport
  useEffect(() => {
    const el = tablistRef.current;
    if (!el || !showGlowHint || tabs.length <= 1 || hasTriggeredGlow.current) return;

    let hideTimer: ReturnType<typeof setTimeout> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !hasTriggeredGlow.current) {
          hasTriggeredGlow.current = true;
          setIsGlowing(true);
          hideTimer = setTimeout(() => setIsGlowing(false), 3400);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [showGlowHint, tabs.length]);

  const sizeClasses = {
    sm: "px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs gap-1 sm:gap-1.5 rounded-lg",
    md: "px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm gap-1.5 sm:gap-2 rounded-lg",
  };

  const handleClick = (tab: TabItem<T>) => {
    if (tab.disabled) return;
    setHasInteracted(true);
    if (tab.id === activeTab) return;
    if (playSound) {
      audioEngine.playKeyClick("down");
    }
    onChange(tab.id);
  };

  return (
    <motion.div
      ref={tablistRef}
      role="tablist"
      animate={
        visibleGlow
          ? {
              scale: [1, 1.03, 1],
              boxShadow: [
                "0 0 0 0 rgba(255,255,255,0)",
                "0 0 0 1px rgba(255,255,255,0.55), 0 0 26px 4px rgba(255,255,255,0.26), 0 0 48px 8px rgba(255,255,255,0.1)",
                "0 0 0 1px rgba(255,255,255,0.42), 0 0 20px 2px rgba(255,255,255,0.18), 0 0 36px 4px rgba(255,255,255,0.07)",
                "0 0 0 0 rgba(255,255,255,0)",
              ],
            }
          : { scale: 1, boxShadow: "0 0 0 0 rgba(255,255,255,0)" }
      }
      transition={{
        duration: visibleGlow ? 3.2 : 0.3,
        times: visibleGlow ? [0, 0.18, 0.72, 1] : undefined,
        ease: "easeInOut",
      }}
      className={cn(
        "flex w-full justify-between sm:inline-flex sm:w-auto sm:justify-start items-center gap-1 p-1 rounded-xl bg-[#0c0d11]/90 border border-neutral-700/55 backdrop-blur-sm max-w-full overflow-x-auto scrollbar-none font-mono select-none shrink-0",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const resolvedIcon =
          typeof tab.icon === "function" ? tab.icon(isActive) : tab.icon;

        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            disabled={tab.disabled}
            onClick={() => handleClick(tab)}
            className={cn(
              "group relative flex-auto sm:flex-none inline-flex items-center justify-center font-mono font-medium transition-colors whitespace-nowrap focus:outline-none shrink-0 cursor-pointer",
              sizeClasses[size],
              isActive
                ? "text-black font-bold"
                : "text-neutral-400 hover:text-white hover:bg-neutral-900/60",
              tab.disabled && "opacity-40 cursor-not-allowed pointer-events-none",
              tabClassName,
              tab.className
            )}
          >
            {/* Animated Sliding Pill */}
            {isActive && (
              <motion.div
                layoutId={activeLayoutId}
                className="absolute inset-0 bg-white rounded-lg shadow-sm"
                transition={{
                  type: "spring",
                  stiffness: 450,
                  damping: 32,
                  mass: 0.8,
                }}
              />
            )}

            {/* Tab Content */}
            <span
              className={cn(
                "relative z-10 flex items-center gap-1.5 transition-colors duration-150",
                isActive
                  ? "text-black font-bold"
                  : "text-neutral-400 group-hover:text-white"
              )}
            >
              {resolvedIcon}
              {tab.label !== undefined && <span>{tab.label}</span>}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "text-[10px] ml-0.5",
                    isActive
                      ? "text-black/70 font-semibold"
                      : "text-neutral-400"
                  )}
                >
                  ({tab.count})
                </span>
              )}
              {tab.badge}
            </span>
          </button>
        );
      })}
    </motion.div>
  );
}

// Export alias for developer convenience
export const TabNav = TabNavigation;
