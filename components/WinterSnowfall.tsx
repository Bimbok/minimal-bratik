"use client";

import React, { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
}

/**
 * Active during the winter season only (December, January, February).
 */
function isWinterSeason(): boolean {
  const month = new Date().getMonth(); // 0 = Jan, 1 = Feb, 11 = Dec
  return month === 11 || month === 0 || month === 1;
}

/**
 * Subtle, non-distracting ambient snowfall rendered behind the main card.
 * Automatically disabled outside winter and when reduced motion is preferred.
 */
export const WinterSnowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!isWinterSeason()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createFlake = (randomY: boolean): Snowflake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -8,
      r: 0.9 + Math.random() * 1.4,
      speedY: 0.22 + Math.random() * 0.42,
      swayAmp: 0.2 + Math.random() * 0.45,
      swaySpeed: 0.004 + Math.random() * 0.008,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.16 + Math.random() * 0.22,
    });

    const getFlakeCount = (w: number) => (w < 768 ? 18 : 38);

    let flakes: Snowflake[] = Array.from({ length: getFlakeCount(width) }, () =>
      createFlake(true)
    );

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    resize();

    let rafId: number | null = null;
    let time = 0;

    const draw = () => {
      if (document.visibilityState === "hidden") {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      time += 1;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += Math.sin(time * f.swaySpeed + f.phase) * f.swayAmp;

        if (f.y > height + 8) {
          flakes[i] = createFlake(false);
        } else if (f.x > width + 8) {
          f.x = -8;
        } else if (f.x < -8) {
          f.x = width + 8;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 244, 255, ${f.opacity})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (rafId === null && document.visibilityState === "visible") {
        rafId = requestAnimationFrame(draw);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopLoop();
      } else {
        startLoop();
      }
    };

    startLoop();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopLoop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      ctx.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none select-none"
    />
  );
};
