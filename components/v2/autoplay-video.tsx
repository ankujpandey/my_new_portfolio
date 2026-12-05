"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "autoPlay" | "muted">;

/**
 * Muted, looping video that reliably autoplays. React sets `muted` as a property,
 * so when the element is created on the client (e.g. after a hydration re-render)
 * browsers can treat it as unmuted and block autoplay. We force muted and call
 * play() ourselves, and resume it whenever it scrolls back into view.
 */
export function AutoplayVideo(props: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");

    const play = () => {
      if (video.paused) video.play().catch(() => {});
    };
    play();

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
    });
    io.observe(video);
    video.addEventListener("canplay", play);
    return () => {
      io.disconnect();
      video.removeEventListener("canplay", play);
    };
  }, []);

  return <video ref={ref} autoPlay muted loop playsInline preload="auto" {...props} />;
}
