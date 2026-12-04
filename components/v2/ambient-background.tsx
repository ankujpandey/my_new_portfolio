"use client";

import { useEffect, useRef } from "react";

interface Props {
  isDarkMode: boolean;
}

// Fixed positions so server and client render the same markup.
const SPARKS = [
  { left: "6%", size: 4, duration: 22, delay: 0 },
  { left: "14%", size: 3, duration: 28, delay: 6 },
  { left: "23%", size: 5, duration: 25, delay: 12 },
  { left: "35%", size: 3, duration: 30, delay: 3 },
  { left: "47%", size: 4, duration: 24, delay: 15 },
  { left: "58%", size: 3, duration: 27, delay: 8 },
  { left: "66%", size: 5, duration: 23, delay: 18 },
  { left: "74%", size: 3, duration: 29, delay: 2 },
  { left: "83%", size: 4, duration: 26, delay: 10 },
  { left: "92%", size: 3, duration: 31, delay: 14 },
];

/**
 * Page-wide animated backdrop: drifting aurora blobs, a slowly panning grid,
 * rising sparks and a soft cursor spotlight. Pure CSS animation; the cursor
 * position is written to CSS variables directly, so React never re-renders.
 */
export function AmbientBackground({ isDarkMode }: Props) {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
        el.style.opacity = "1";
      });
    };
    const onLeave = () => (el.style.opacity = "0");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const blobs = isDarkMode
    ? [
        "bg-amber-500/[.13]",
        "bg-rose-600/[.11]",
        "bg-indigo-500/[.13]",
        "bg-teal-500/[.09]",
      ]
    : [
        "bg-orange-200/[.39]",
        "bg-rose-200/[.33]",
        "bg-amber-100/50",
        "bg-emerald-100/[.33]",
      ];

  return (
    <div
      aria-hidden
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-colors duration-500 ${
        isDarkMode ? "bg-slate-950" : "bg-orange-50/20"
      }`}>
      {/* Aurora blobs */}
      <div className={`ambient-blob ambient-blob-1 ${blobs[0]}`} />
      <div className={`ambient-blob ambient-blob-2 ${blobs[1]}`} />
      <div className={`ambient-blob ambient-blob-3 ${blobs[2]}`} />
      <div className={`ambient-blob ambient-blob-4 ${blobs[3]}`} />

      {/* Panning grid, faded out towards the edges */}
      <div
        className="ambient-grid absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${
            isDarkMode ? "rgba(251,191,36,0.055)" : "rgba(234,88,12,0.065)"
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDarkMode ? "rgba(251,191,36,0.055)" : "rgba(234,88,12,0.065)"
          } 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
        }}
      />

      {/* Rising sparks */}
      {SPARKS.map((spark, i) => (
        <span
          key={i}
          className={`ambient-spark ${
            isDarkMode ? "bg-amber-300" : "bg-orange-400"
          }`}
          style={{
            left: spark.left,
            width: spark.size,
            height: spark.size,
            animationDuration: `${spark.duration}s`,
            animationDelay: `-${spark.delay}s`,
            boxShadow: `0 0 ${spark.size * 3}px ${
              isDarkMode ? "rgba(252,211,77,0.5)" : "rgba(251,146,60,0.45)"
            }`,
          }}
        />
      ))}

      {/* Cursor spotlight (desktop only) */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(500px circle at var(--x, 50%) var(--y, 30%), ${
            isDarkMode ? "rgba(251,191,36,0.05)" : "rgba(249,115,22,0.06)"
          }, transparent 70%)`,
        }}
      />

      {/* Soft vignette keeps edges calm and text readable */}
      <div
        className="absolute inset-0"
        style={{
          background: isDarkMode
            ? "radial-gradient(ellipse at center, transparent 40%, rgba(2,6,23,0.7) 100%)"
            : "radial-gradient(ellipse at center, transparent 50%, rgba(255,255,255,0.6) 100%)",
        }}
      />
    </div>
  );
}
