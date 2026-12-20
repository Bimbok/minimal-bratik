"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { audioEngine } from "../../lib/audio";
import { motion, AnimatePresence } from "framer-motion";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  headerActions?: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";
  className?: string;
  bodyClassName?: string;
  topAccentClassName?: string;
  children: React.ReactNode;
}

let activeModalCount = 0;

const maxWidthMap = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  icon,
  headerActions,
  footer,
  maxWidth = "3xl",
  className,
  bodyClassName,
  topAccentClassName,
  children,
}) => {
  // Listen for Escape key and lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const mainLenis = (
      window as unknown as { lenis?: { stop: () => void; start: () => void } }
    ).lenis;
    activeModalCount += 1;
    if (activeModalCount === 1) {
      if (mainLenis) mainLenis.stop();
      document.body.style.overflow = "hidden";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        audioEngine.playKeyClick("down");
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      activeModalCount = Math.max(0, activeModalCount - 1);
      if (activeModalCount === 0) {
        if (mainLenis) mainLenis.start();
        document.body.style.overflow = "";
      }
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    audioEngine.playKeyClick("down");
    onClose();
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 font-mono"
        >
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* Modal Dialog Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", damping: 24, stiffness: 300 }}
            className={cn(
              "relative w-full rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden flex flex-col z-10 max-h-[92vh]",
              maxWidthMap[maxWidth],
              className
            )}
          >
            {/* Optional Top Gradient Accent */}
            {topAccentClassName && (
              <div
                className={cn(
                  "absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent to-transparent z-20 pointer-events-none",
                  topAccentClassName
                )}
              />
            )}

            {/* Modal Header */}
            {(title || headerActions) && (
              <div className="px-4 sm:px-5 py-3.5 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between shrink-0 gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {icon && <span className="text-white shrink-0">{icon}</span>}
                  {title && (
                    <div className="font-extrabold text-sm text-white font-sans tracking-tight min-w-0 truncate">
                      {title}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {headerActions}
                  <button
                    onClick={handleClose}
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                    aria-label="Close dialog"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Modal Body */}
            <div className={cn("overflow-y-auto flex-1 p-4 sm:p-5", bodyClassName)}>
              {children}
            </div>

            {/* Optional Modal Footer */}
            {footer && (
              <div className="px-4 sm:px-5 py-3 bg-neutral-950 border-t border-neutral-800 shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
