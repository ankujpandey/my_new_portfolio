"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { SiMysql, SiNodedotjs, SiTypescript } from "react-icons/si";

interface Props {
  isDarkMode: boolean;
}

/*
 * "Breaking out of the editor": a code-editor window with the cut-out photo
 * rising above its top edge, plus three glass cards with real facts.
 * Geometry is relative to --s (the portrait width):
 *   window : top 0.3s, bottom at 1.0s, full width
 *   photo  : 1.02s wide, top 0.1s, reaching both window edges and clipped to
 *            the window's bottom edge
 * The piece tilts toward the cursor (desktop) or with touch-drag and the
 * gyroscope (phones); at rest it stays untransformed so text is crisp.
 */
const WINDOW_TOP = 0.3;
const WINDOW_RADIUS = 28;

// Mock code lines: indent (in steps) + coloured token widths (in %).
const CODE: { indent: number; tokens: [number, number][] }[] = [
  { indent: 0, tokens: [[14, 0], [22, 1], [10, 4]] },
  { indent: 1, tokens: [[12, 2], [30, 4]] },
  { indent: 1, tokens: [[18, 0], [16, 3], [12, 4]] },
  { indent: 2, tokens: [[26, 1], [14, 4]] },
  { indent: 2, tokens: [[10, 2], [20, 3]] },
  { indent: 1, tokens: [[8, 4]] },
  { indent: 1, tokens: [[16, 0], [24, 1]] },
  { indent: 0, tokens: [[6, 4]] },
];

export function HeroPortrait({ isDarkMode }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  // 3D tilt: follows the cursor on desktop; on phones it follows touch-drag
  // over the image and the device gyroscope. Skipped for reduced motion.
  useEffect(() => {
    const box = boxRef.current;
    const tilt = tiltRef.current;
    if (!box || !tilt) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const apply = (px: number, py: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        tilt.style.transformStyle = "preserve-3d";
        tilt.style.transform = `perspective(1100px) rotateX(${py * -10}deg) rotateY(${px * 14}deg)`;
        tilt.style.setProperty("--d", "1");
        tilt.style.setProperty("--px", `${px}`);
        tilt.style.setProperty("--py", `${py}`);
      });
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      // Back to a flat, untransformed state so text renders crisp.
      tilt.style.transform = "none";
      tilt.style.transformStyle = "flat";
      tilt.style.setProperty("--d", "0");
      tilt.style.setProperty("--px", "0");
      tilt.style.setProperty("--py", "0");
    };
    const fromPoint = (x: number, y: number) => {
      const r = box.getBoundingClientRect();
      apply((x - r.left) / r.width - 0.5, (y - r.top) / r.height - 0.5);
    };
    const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v));

    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(
      target: Window | HTMLElement,
      type: K,
      fn: (e: WindowEventMap[K]) => void,
      opts?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => target.removeEventListener(type, fn as EventListener, opts));
    };

    if (window.matchMedia("(pointer: fine)").matches) {
      on(box, "pointermove", e => fromPoint(e.clientX, e.clientY));
      on(box, "pointerleave", reset);
    } else {
      // Touch: drag a finger over the image (page scrolling still works).
      let touching = false;
      on(box, "touchstart", e => {
        touching = true;
        fromPoint(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      on(box, "touchmove", e => fromPoint(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
      on(box, "touchend", () => {
        touching = false;
        reset();
      });

      // Gyroscope: only while the image is on screen.
      let visible = false;
      let baseBeta: number | null = null;
      const onOrient = (e: DeviceOrientationEvent) => {
        if (!visible || touching || e.beta == null || e.gamma == null) return;
        baseBeta ??= e.beta; // how the phone was held when we started = neutral
        apply(clamp(e.gamma / 40), clamp((e.beta - baseBeta) / 40));
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) {
          baseBeta = null;
          reset();
        }
      });
      io.observe(box);
      cleanups.push(() => io.disconnect());

      type IOSOrientation = typeof DeviceOrientationEvent & {
        requestPermission?: () => Promise<"granted" | "denied">;
      };
      const DOE = window.DeviceOrientationEvent as IOSOrientation | undefined;
      if (DOE?.requestPermission) {
        // iOS asks once, and only from a tap.
        const ask = () => {
          DOE.requestPermission?.()
            .then(state => {
              if (state === "granted") on(window, "deviceorientation", onOrient);
            })
            .catch(() => {});
        };
        box.addEventListener("click", ask, { once: true });
        cleanups.push(() => box.removeEventListener("click", ask));
      } else if (DOE) {
        on(window, "deviceorientation", onOrient);
      }
    }

    return () => {
      cancelAnimationFrame(frame);
      cleanups.forEach(fn => fn());
    };
  }, []);

  const tokenColors = isDarkMode
    ? ["bg-amber-400/70", "bg-rose-400/60", "bg-sky-400/60", "bg-emerald-400/60", "bg-slate-600"]
    : ["bg-orange-300", "bg-rose-300", "bg-sky-300", "bg-emerald-300", "bg-slate-200"];

  const glass = isDarkMode
    ? "bg-slate-800 ring-1 ring-white/10 text-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]"
    : "bg-white ring-1 ring-orange-100 text-slate-900 shadow-[0_20px_40px_-14px_rgba(234,88,12,0.35)]";

  return (
    <div
      ref={boxRef}
      className="relative [--s:16rem] sm:[--s:21rem] lg:[--s:25rem]"
      style={{ width: "var(--s)", height: "calc(var(--s) * 1.06)" }}>
      <div
        ref={tiltRef}
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: "none" }}>
        {/* Glow behind everything */}
        <div
          className={`absolute inset-x-[6%] top-[18%] bottom-[2%] rounded-[40px] blur-3xl ${
            isDarkMode
              ? "bg-gradient-to-br from-amber-500/40 via-rose-500/25 to-indigo-600/40"
              : "bg-gradient-to-br from-orange-300/70 via-rose-300/50 to-amber-200/70"
          }`}
        />

        {/* Editor window */}
        <div
          className={`absolute inset-x-0 overflow-hidden ${
            isDarkMode
              ? "bg-gradient-to-b from-slate-800 to-slate-900 ring-1 ring-amber-400/25"
              : "bg-gradient-to-b from-white to-orange-50 ring-1 ring-orange-200"
          }`}
          style={{
            top: `calc(var(--s) * ${WINDOW_TOP})`,
            bottom: "calc(var(--s) * 0.06)",
            borderRadius: WINDOW_RADIUS,
          }}>
          <div
            className={`flex items-center gap-1.5 px-4 py-3 border-b ${
              isDarkMode ? "border-white/10" : "border-orange-100"
            }`}>
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="space-y-2.5 px-5 py-4">
            {CODE.map((line, i) => (
              <div key={i} className="flex gap-1.5" style={{ paddingLeft: line.indent * 16 }}>
                {line.tokens.map(([w, c], j) => (
                  <span
                    key={j}
                    className={`h-2 rounded-full ${tokenColors[c]}`}
                    style={{ width: `${w}%` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Photo: rises above the window, reaches its side edges, clipped to its bottom edge */}
        <div
          className="absolute inset-x-0 top-0 overflow-hidden"
          style={{
            transform: "translateZ(calc(var(--d, 0) * 20px))",
            transition: "transform 300ms ease-out",
            bottom: "calc(var(--s) * 0.06)",
            borderRadius: `0 0 ${WINDOW_RADIUS}px ${WINDOW_RADIUS}px`,
          }}>
          <Image
            src="/my_image.png"
            alt="Ankuj Pandey"
            width={1678}
            height={1827}
            priority
            sizes="(max-width: 640px) 270px, (max-width: 1024px) 350px, 420px"
            className="absolute left-1/2 max-w-none h-auto -translate-x-1/2 drop-shadow-[0_12px_24px_rgba(0,0,0,0.25)]"
            style={{ width: "calc(var(--s) * 1.02)", top: "calc(var(--s) * 0.1)" }}
          />
        </div>

        {/* Card: tests */}
        <div
          className="absolute -left-[20%] top-[74%] sm:top-[60%]"
          style={{ transform: "translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 14px), calc(var(--d, 0) * 70px))", transition: "transform 300ms ease-out" }}>
          <div className="animate-fade-in-up animation-delay-400 [animation-fill-mode:both]">
            <div className={`hero-card-float flex items-center gap-2 sm:gap-2.5 rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 ${glass}`}>
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs sm:text-sm font-bold">2,200+ tests</span>
                <span className={`block text-[11px] font-medium ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                  passing on every change
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Card: experience */}
        <div
          className="absolute -right-[12%] -bottom-[6%] sm:-right-[10%] sm:bottom-[0%]"
          style={{ transform: "translate3d(calc(var(--px, 0) * 18px), calc(var(--py, 0) * 18px), calc(var(--d, 0) * 90px))", transition: "transform 300ms ease-out" }}>
          <div className="animate-fade-in-up animation-delay-600 [animation-fill-mode:both]">
            <div
              className={`hero-card-float flex items-center gap-2 sm:gap-2.5 rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 ${glass}`}
              style={{ animationDelay: "-2s" }}>
              <span
                className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl text-white ${
                  isDarkMode
                    ? "bg-gradient-to-br from-amber-500 to-orange-600"
                    : "bg-gradient-to-br from-orange-500 to-rose-500"
                }`}>
                <Briefcase className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs sm:text-sm font-bold">3+ Years</span>
                <span className={`block text-[11px] font-medium ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                  Full-stack journey
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Card: stack */}
        <div
          className="absolute -left-[6%] top-[13%]"
          style={{ transform: "translate3d(calc(var(--px, 0) * 12px), calc(var(--py, 0) * 12px), calc(var(--d, 0) * 60px))", transition: "transform 300ms ease-out" }}>
          <div className="animate-fade-in-up animation-delay-800 [animation-fill-mode:both]">
            <div
              className={`hero-card-float flex items-center gap-1.5 rounded-full p-1.5 ${glass}`}
              style={{ animationDelay: "-4s" }}>
              {[
                { Icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
                { Icon: SiNodedotjs, color: "#339933", label: "Node.js" },
                { Icon: SiMysql, color: "#4479A1", label: "MySQL" },
              ].map(({ Icon, color, label }) => (
                <span
                  key={label}
                  title={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: color }}>
                  <Icon className="h-4 w-4" aria-label={label} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
