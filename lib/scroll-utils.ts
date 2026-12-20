/**
 * Detects mobile/touch-primary browsers where native OS scrolling should be used
 * instead of JS-based Lenis smooth scrolling.
 */
export function isMobileBrowser(): boolean {
  if (typeof window === "undefined") return false;

  const ua = navigator.userAgent || "";
  const isMobileUA =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua);
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isSmallViewport = window.matchMedia("(max-width: 768px)").matches;

  return isMobileUA || isCoarsePointer || isSmallViewport;
}
