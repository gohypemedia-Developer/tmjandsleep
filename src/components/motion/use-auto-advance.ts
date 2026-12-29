"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

/** How long a slide's move takes. */
export const SLIDE_MS = 1000;
/** How long each slide stays before auto-advancing. */
export const AUTO_ADVANCE_MS = 4000;

/**
 * Phone-only autoplay for carousels: calls `advance` every AUTO_ADVANCE_MS
 * while `target` is on screen. It does not start before the user reaches the section,
 * stops when it scrolls away, and pauses after the user touches the carousel.
 * Off for reduced motion and from the md breakpoint up.
 * Returns `pause()` for manual navigation (arrows, dots).
 */
export function useAutoAdvance(
  target: RefObject<HTMLElement | null>,
  advance: () => void,
  enabled = true,
  onEnter?: () => void,
) {
  const advanceRef = useRef(advance);
  const onEnterRef = useRef(onEnter);
  const pausedUntil = useRef(0);

  useEffect(() => {
    advanceRef.current = advance;
    onEnterRef.current = onEnter;
  });

  const pause = useCallback(() => {
    pausedUntil.current = Date.now() + AUTO_ADVANCE_MS * 2;
  }, []);

  useEffect(() => {
    const el = target.current;
    if (!el || !enabled) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let timer = 0;

    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };
    const start = () => {
      stop();
      if (!inView || !mobile.matches || reduce.matches) return;
      timer = window.setInterval(() => {
        if (document.hidden || Date.now() < pausedUntil.current) return;
        advanceRef.current();
      }, AUTO_ADVANCE_MS);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        const wasInView = inView;
        inView = entry.isIntersecting;
        if (inView && !wasInView && mobile.matches) onEnterRef.current?.();
        start();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("pointerdown", pause, { passive: true });
    mobile.addEventListener("change", start);
    reduce.addEventListener("change", start);

    return () => {
      stop();
      io.disconnect();
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("pointerdown", pause);
      mobile.removeEventListener("change", start);
      reduce.removeEventListener("change", start);
    };
  }, [target, enabled, pause]);

  return pause;
}
