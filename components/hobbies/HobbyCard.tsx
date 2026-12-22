"use client";

import React from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Card, Badge, Skeleton } from "../ui";
import { audioEngine } from "../../lib/audio";
import { cn } from "../../lib/utils";

interface HobbyCardShellProps {
  accentViaClassName: string;
  iconBoxClassName?: string;
  icon: React.ReactNode;
  title: string;
  badgeLabel: string;
  subtitle: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export const HobbyCardShell: React.FC<HobbyCardShellProps> = ({
  accentViaClassName,
  iconBoxClassName,
  icon,
  title,
  badgeLabel,
  subtitle,
  headerAction,
  children,
}) => {
  return (
    <Card
      variant="interactive"
      className="p-5 sm:p-6 bg-[#171a20] border-neutral-700/55 relative"
    >
      {/* Subtle Top Gradient Accent */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent to-transparent transition-opacity",
          accentViaClassName
        )}
      />

      {/* Module Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={cn(
              "w-10 h-10 rounded-xl bg-[#0c0d11] border border-neutral-700/50 flex items-center justify-center text-white shadow-inner transition-colors shrink-0",
              iconBoxClassName
            )}
          >
            {icon}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold text-white font-sans tracking-tight">
                {title}
              </h3>
              <Badge variant="subtle" className="text-[10px]">
                {badgeLabel}
              </Badge>
            </div>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              {subtitle}
            </p>
          </div>
        </div>

        {headerAction && (
          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            {headerAction}
          </div>
        )}
      </div>

      {children}
    </Card>
  );
};

interface HobbyCardFooterProps {
  summary: React.ReactNode;
  actionLabel: string;
  onAction: () => void;
  profileUrl: string;
  profileLabel: string;
  profileIcon: React.ReactNode;
  className?: string;
}

export const HobbyCardFooter: React.FC<HobbyCardFooterProps> = ({
  summary,
  actionLabel,
  onAction,
  profileUrl,
  profileLabel,
  profileIcon,
  className,
}) => {
  return (
    <div
      className={cn(
        "mt-4 pt-3 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs",
        className
      )}
    >
      <div className="w-full sm:w-auto min-w-0 flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 text-center sm:text-left text-neutral-400 text-[11px] font-sans">
        {summary}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 shrink-0">
        <button
          onClick={() => {
            audioEngine.playKeyClick("down");
            onAction();
          }}
          className="text-xs text-neutral-300 hover:text-white font-medium flex items-center gap-1 hover:underline cursor-pointer"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-3 h-3" />
        </button>

        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => audioEngine.playKeyClick("enter")}
          className="text-xs text-neutral-400 hover:text-white font-medium flex items-center gap-1.5 hover:underline"
        >
          {profileIcon}
          <span>{profileLabel}</span>
          <ExternalLink className="w-3 h-3 text-neutral-400" />
        </a>
      </div>
    </div>
  );
};

interface HobbyBoxedStat {
  label: string;
  value: React.ReactNode;
}

export const HobbyBoxedStats: React.FC<{
  stats: HobbyBoxedStat[];
  isLoading?: boolean;
}> = ({ stats, isLoading = false }) => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 font-mono text-center">
    {stats.map((stat) => (
      <div
        key={stat.label}
        className="p-2.5 rounded-xl bg-[#0c0d11] border border-neutral-700/50"
      >
        <div
          suppressHydrationWarning
          className="text-base font-extrabold text-white h-6 flex items-center justify-center"
        >
          {isLoading ? <Skeleton className="h-4 w-12" /> : stat.value}
        </div>
        <div className="text-[10px] text-neutral-400 uppercase tracking-wider">
          {stat.label}
        </div>
      </div>
    ))}
  </div>
);

export const LiveEqualizerLabel: React.FC<{ label: string }> = ({ label }) => (
  <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
    <span className="flex items-center gap-0.5 h-2.5">
      <span className="w-0.5 h-full bg-sky-400 rounded-full animate-pulse" />
      <span className="w-0.5 h-2/3 bg-sky-400 rounded-full animate-pulse [animation-delay:150ms]" />
      <span className="w-0.5 h-4/5 bg-sky-400 rounded-full animate-pulse [animation-delay:300ms]" />
    </span>
    <span>{label}</span>
  </span>
);
