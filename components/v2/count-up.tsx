"use client";

import { useEffect, useState } from "react";
import { useInView } from "./reveal";

interface CountUpProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

/** Animates a number from 0 to `value` once it scrolls into view. */
export function CountUp({ value, suffix = "", durationMs = 1400 }: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, durationMs]);

  return (
    <span ref={ref}>
      {current}
      {suffix}
    </span>
  );
}
