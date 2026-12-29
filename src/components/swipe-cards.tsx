"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { SLIDE_MS, useAutoAdvance } from "@/components/motion/use-auto-advance";
import { CarouselDots, SideArrows } from "@/components/carousel-controls";
import type { Tone } from "@/components/section";
import { cn } from "@/lib/utils";

const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

/**
 * Phone: a horizontal swipe track (scroll-snap), one card at a time, with
 * prev/next arrows on the card's edges (following mid-screen, like CardCarousel)
 * and dots below; it auto-advances while on screen.
 * md and up: a plain two-column grid.
 * Give each child `w-full shrink-0 snap-start` so it sizes as a slide.
 */
export function SwipeCards({ children, label, tone = "dark" }: { children: ReactNode; label: string; tone?: Tone }) {
  const track = useRef<HTMLDivElement>(null);
  const anim = useRef(0);
  const userMoved = useRef(false);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  const slides = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollLeft = 0;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const items = slides();
        if (!items.length) return;
        const origin = items[0].offsetLeft;
        let best = 0;
        items.forEach((item, i) => {
          if (Math.abs(item.offsetLeft - origin - el.scrollLeft) < Math.abs(items[best].offsetLeft - origin - el.scrollLeft)) best = i;
        });
        setActive(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(anim.current);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  /** Stop a running slide animation and hand scrolling back to the user. */
  const cancelSlide = () => {
    cancelAnimationFrame(anim.current);
    if (track.current) track.current.style.scrollSnapType = "";
  };

  /** Eased scroll to slide `i` over SLIDE_MS (snap is off while it runs, or it fights each frame). */
  const slideTo = (i: number) => {
    const el = track.current;
    const items = slides();
    if (!el || !items[i]) return;
    cancelSlide();
    const from = el.scrollLeft;
    const to = Math.min(items[i].offsetLeft - items[0].offsetLeft, el.scrollWidth - el.clientWidth);
    if (Math.abs(to - from) < 1) return;
    el.style.scrollSnapType = "none";
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / SLIDE_MS);
      el.scrollLeft = from + (to - from) * easeInOut(p);
      if (p < 1) anim.current = requestAnimationFrame(step);
      else el.style.scrollSnapType = "";
    };
    anim.current = requestAnimationFrame(step);
  };

  const pause = useAutoAdvance(
    track,
    () => slideTo((active + 1) % count),
    count > 1,
    () => {
      if (userMoved.current || !track.current) return;
      cancelSlide();
      track.current.scrollLeft = 0;
      setActive(0);
    },
  );

  const go = (i: number) => {
    userMoved.current = true;
    pause();
    slideTo((i + count) % count);
  };

  return (
    <>
      <div className="relative">
        <div
          ref={track}
          role="region"
          aria-roledescription="carousel"
          aria-label={label}
          onTouchStart={() => {
            userMoved.current = true;
            cancelSlide();
          }}
          onPointerDown={() => {
            userMoved.current = true;
            cancelSlide();
          }}
          className={cn(
            "relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 sm:-mx-6 sm:scroll-px-6 sm:px-6",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0",
          )}
        >
          {children}
        </div>
        {count > 1 && <SideArrows tone={tone} onPrev={() => go(active - 1)} onNext={() => go(active + 1)} />}
      </div>

      {count > 1 && (
        <div className="mt-6 flex justify-center md:hidden">
          <CarouselDots count={count} active={active} onSelect={go} tone={tone} />
        </div>
      )}
    </>
  );
}
