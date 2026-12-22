"use client";

import React from "react";
import { cn } from "../../lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  rounded?: "sm" | "md" | "lg" | "xl" | "full";
}

const roundedMap = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

/** Base shimmer placeholder block (uses span so it stays valid inside p/span/inline elements) */
export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  rounded = "md",
  ...props
}) => (
  <span
    aria-hidden="true"
    className={cn("skeleton-shimmer block shrink-0", roundedMap[rounded], className)}
    {...props}
  />
);

/** Reusable row placeholder for media feeds (Music, Cinema, Discord) */
export const SkeletonMediaRow: React.FC<{
  thumbClassName?: string;
  showBadge?: boolean;
  className?: string;
}> = ({
  thumbClassName = "w-9 h-9 rounded-lg",
  showBadge = false,
  className,
}) => (
  <div
    aria-hidden="true"
    className={cn(
      "p-2 rounded-lg bg-[#0c0d11] border border-neutral-700/50 flex items-center justify-between gap-3",
      className
    )}
  >
    <div className="flex items-center gap-2.5 min-w-0 flex-1">
      <Skeleton className={thumbClassName} />
      <div className="space-y-1.5 min-w-0 flex-1">
        <Skeleton className="h-3 w-3/5 max-w-[180px]" />
        <Skeleton className="h-2.5 w-2/5 max-w-[130px]" />
      </div>
    </div>
    <div className="flex flex-col items-end gap-1 shrink-0">
      {showBadge && <Skeleton className="h-4 w-16 rounded" />}
      <Skeleton className="h-2.5 w-11" />
    </div>
  </div>
);

/** Reusable stat tile grid matching HobbyBoxedStats & GitHub metric cards */
export const SkeletonStatGrid: React.FC<{
  count?: number;
  className?: string;
  itemClassName?: string;
  centered?: boolean;
}> = ({ count = 4, className, itemClassName, centered = true }) => (
  <div
    aria-hidden="true"
    className={cn("grid grid-cols-2 sm:grid-cols-4 gap-2", className)}
  >
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className={cn(
          "p-2.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 space-y-1.5 flex flex-col",
          centered ? "items-center" : "items-start",
          itemClassName
        )}
      >
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-2.5 w-16" />
      </div>
    ))}
  </div>
);

/** Reusable GitHub contribution calendar heatmap shimmer grid (7 × 44 blocks) */
export const GithubCalendarSkeleton: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div
    aria-hidden="true"
    className={cn("w-full space-y-2 py-1 select-none", className)}
  >
    <div className="flex items-center justify-between px-1">
      <div className="flex items-center gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-2.5 w-7" />
        ))}
      </div>
      <Skeleton className="h-2.5 w-16 hidden sm:block" />
    </div>

    <div className="grid grid-flow-col auto-cols-fr gap-[3px] w-full overflow-hidden">
      {Array.from({ length: 42 }).map((_, colIdx) => (
        <div key={colIdx} className="grid grid-rows-7 gap-[3px]">
          {Array.from({ length: 7 }).map((__, rowIdx) => (
            <Skeleton
              key={rowIdx}
              rounded="sm"
              className="w-full aspect-square min-w-[8px] max-w-[11px]"
            />
          ))}
        </div>
      ))}
    </div>

    <div className="flex items-center justify-between px-1 pt-0.5">
      <Skeleton className="h-2.5 w-36" />
      <div className="flex items-center gap-1">
        <Skeleton className="h-2 w-6" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} rounded="sm" className="w-2.5 h-2.5" />
        ))}
        <Skeleton className="h-2 w-6" />
      </div>
    </div>
  </div>
);

/** Compact skeleton matching the slim side-by-side Discord Presence dock */
export const DiscordDockSkeleton: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div
    aria-hidden="true"
    className={cn(
      "rounded-xl bg-[#0b0c10]/90 border border-neutral-700/55 overflow-hidden flex flex-col h-full min-h-[96px]",
      className
    )}
  >
    <div className="px-3 py-1.5 flex items-center justify-between gap-2 border-b border-neutral-700/45 bg-[#171a20]/90">
      <div className="flex items-center gap-2">
        <Skeleton className="w-3.5 h-3.5 rounded" />
        <Skeleton className="h-2.5 w-24" />
      </div>
      <Skeleton className="h-3.5 w-20 hidden sm:block" />
    </div>
    <div className="p-2 flex-1 flex flex-col justify-center">
      <SkeletonMediaRow
        thumbClassName="w-10 h-10 rounded-lg"
        showBadge
        className="border-0 bg-transparent p-1"
      />
    </div>
  </div>
);

/** Reusable inline skeleton matching the hobby card live spotlight + recent strip */
export const HobbyCardBodySkeleton: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div aria-hidden="true" className={cn("space-y-4", className)}>
    <SkeletonStatGrid count={4} />
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
      <div className="lg:col-span-5 p-3.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50 space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-4 w-16 rounded-full" />
        </div>
        <div className="flex items-center gap-3">
          <Skeleton rounded="full" className="w-14 h-14" />
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-2.5 w-1/2" />
            <Skeleton className="h-2.5 w-2/3" />
          </div>
        </div>
        <Skeleton className="h-3 w-28" />
      </div>
      <div className="lg:col-span-7 space-y-1.5">
        <div className="flex items-center justify-between mb-1">
          <Skeleton className="h-2.5 w-28" />
          <Skeleton className="h-2.5 w-24" />
        </div>
        <SkeletonMediaRow />
        <SkeletonMediaRow />
        <SkeletonMediaRow />
      </div>
    </div>
  </div>
);
