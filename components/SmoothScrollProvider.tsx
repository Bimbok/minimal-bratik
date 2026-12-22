"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { isMobileBrowser } from "../lib/scroll-utils";

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    let lenis: Lenis | null = null;
    let rafId: number | null = null;

    const destroyLenis = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      (window as unknown as { lenis: Lenis | null }).lenis = null;
    };

    const syncLenis = () => {
      if (isMobileBrowser()) {
        destroyLenis();
        return;
      }

      if (lenis) return;

      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        wheelMultiplier: 1.15,
        touchMultiplier: 1.5,
        infinite: false,
      });

      // Make lenis globally accessible for smooth keybinding & button scrolling
      (window as unknown as { lenis: Lenis }).lenis = lenis;

      const raf = (time: number) => {
        if (!lenis) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    };

    syncLenis();

    const mobileMq = window.matchMedia("(max-width: 768px)");
    const coarseMq = window.matchMedia("(pointer: coarse)");
    mobileMq.addEventListener("change", syncLenis);
    coarseMq.addEventListener("change", syncLenis);

    return () => {
      mobileMq.removeEventListener("change", syncLenis);
      coarseMq.removeEventListener("change", syncLenis);
      destroyLenis();
    };
  }, []);

  return <>{children}</>;
};
