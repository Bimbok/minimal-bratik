"use client";

import { useEffect, RefObject } from "react";
import Lenis from "lenis";
import { isMobileBrowser } from "./scroll-utils";

interface UseModalLenisOptions {
  enabled: boolean;
  wheelMultiplier?: number;
  deps?: ReadonlyArray<unknown>;
}

/**
 * Attaches an isolated Lenis smooth scroll instance to a modal container on desktop.
 * Automatically disabled on mobile/touch-primary browsers for native OS scrolling.
 */
export function useModalLenis(
  wrapperRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>,
  { enabled, wheelMultiplier = 1.15, deps = [] }: UseModalLenisOptions
) {
  useEffect(() => {
    if (!enabled || isMobileBrowser()) return;
    if (!wrapperRef.current || !contentRef.current) return;

    const modalLenis = new Lenis({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier,
      touchMultiplier: 1.5,
      infinite: false,
    });

    let rafId = 0;
    const raf = (time: number) => {
      modalLenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      modalLenis.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, wrapperRef, contentRef, wheelMultiplier, ...deps]);
}
