"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Background hero video.
 *
 * SEO / performance rules applied here:
 * - Poster paints first and is the LCP candidate (preload lives in Hero).
 * - Video is muted + playsInline so autoplay is allowed without a user gesture.
 * - No audio track; decorative, so aria-hidden.
 * - Prefers-reduced-motion and Save-Data skip the video and keep the poster.
 * - Mobile gets a smaller encode; desktop gets the 1280p file.
 * - preload="none" until we decide to play, then the source is attached.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const saveData = Boolean(connection?.saveData);
    const slowNet = /2g/.test(connection?.effectiveType ?? "");

    if (reduce || saveData || slowNet) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const src = mobile
      ? "/hero/bhogapuram-airport-hero-mobile.mp4"
      : "/hero/bhogapuram-airport-hero.mp4";

    const start = () => {
      if (video.dataset.srcAttached === "1") return;
      video.dataset.srcAttached = "1";
      video.src = src;
      video.load();
      const play = () => {
        video
          .play()
          .then(() => setReady(true))
          .catch(() => {
            /* Autoplay blocked — poster stays visible. */
          });
      };
      if (video.readyState >= 2) play();
      else video.addEventListener("loadeddata", play, { once: true });
    };

    // Defer the download until the first paint of the poster has a head start.
    let cancelled = false;
    const run = () => {
      if (!cancelled) start();
    };
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(run, { timeout: 1200 });
    } else {
      timeoutId = setTimeout(run, 400);
    }
    return () => {
      cancelled = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={`hero__video${ready ? " hero__video--ready" : ""}`}
      muted
      playsInline
      loop
      autoPlay
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden
      tabIndex={-1}
      poster="/hero/bhogapuram-airport-hero-poster.jpg"
    />
  );
}
