"use client";

import React from "react";
import { cn } from "../../lib/utils";
import { audioEngine } from "../../lib/audio";

export type ButtonVariant =
  | "default"
  | "primary"
  | "secondary"
  | "accent"
  | "outline"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  playSound?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  default:
    "bg-[#1f232b] border border-neutral-600/80 text-neutral-100 hover:bg-[#292e39] hover:border-neutral-400/80 hover:text-white shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_2px_6px_rgba(0,0,0,0.45)]",
  primary:
    "bg-white text-black font-extrabold hover:bg-neutral-100 shadow-[0_2px_12px_rgba(255,255,255,0.16)]",
  secondary:
    "bg-[#1e222a] border border-neutral-600/75 text-neutral-200 hover:bg-[#282d38] hover:text-white hover:border-neutral-400/80 shadow-[0_1px_0_0_rgba(255,255,255,0.05)_inset,0_2px_6px_rgba(0,0,0,0.4)] font-mono",
  accent:
    "bg-[#272c36] border border-neutral-500/80 text-white hover:bg-[#323845] hover:border-neutral-300 shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset,0_2px_8px_rgba(0,0,0,0.5)] font-mono font-semibold",
  outline:
    "bg-[#181b22] border border-neutral-600/75 text-neutral-200 hover:bg-[#232732] hover:border-neutral-400/80 hover:text-white shadow-sm",
  ghost:
    "bg-transparent text-neutral-300 hover:bg-white/[0.08] hover:text-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-2.5 py-1 text-[11px] gap-1.5 rounded-lg",
  md: "px-3 py-1.5 text-xs gap-2 rounded-lg",
  lg: "px-3.5 py-2 text-xs sm:text-sm gap-2 rounded-lg",
  icon: "p-2 rounded-lg justify-center",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    BaseButtonProps {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "default",
      size = "md",
      playSound = true,
      className,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (playSound) {
        audioEngine.playKeyClick("down");
      }
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        onClick={handleClick}
        className={cn(
          "inline-flex items-center justify-center transition-all cursor-pointer select-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export interface LinkButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    BaseButtonProps {}

export const LinkButton = React.forwardRef<HTMLAnchorElement, LinkButtonProps>(
  (
    {
      variant = "secondary",
      size = "md",
      playSound = true,
      className,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (playSound) {
        audioEngine.playKeyClick("down");
      }
      onClick?.(e);
    };

    return (
      <a
        ref={ref}
        onClick={handleClick}
        className={cn(
          "inline-flex items-center justify-center transition-all select-none active:scale-[0.98]",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }
);
LinkButton.displayName = "LinkButton";

export interface GlowButtonProps extends Omit<ButtonProps, "variant"> {
  wrapperClassName?: string;
}

export const GlowButton = React.forwardRef<HTMLButtonElement, GlowButtonProps>(
  ({ className, wrapperClassName, size = "lg", children, ...props }, ref) => {
    return (
      <div
        className={cn(
          "relative group/glow inline-flex rounded-xl p-[1.5px] bg-gradient-to-r from-neutral-400 via-white to-neutral-500 hover:from-white hover:via-neutral-200 hover:to-neutral-400 transition-all duration-500 shadow-md hover:shadow-lg hover:shadow-white/10",
          wrapperClassName
        )}
      >
        {/* Ambient Background Glow */}
        <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-white/30 via-neutral-300/20 to-white/10 blur-sm opacity-40 group-hover/glow:opacity-100 transition duration-500 pointer-events-none" />

        <Button
          ref={ref}
          variant="primary"
          size={size}
          className={cn("relative rounded-[10px] z-10", className)}
          {...props}
        >
          {children}
        </Button>
      </div>
    );
  }
);
GlowButton.displayName = "GlowButton";
