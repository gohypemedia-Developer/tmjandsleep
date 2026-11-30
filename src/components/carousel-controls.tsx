"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Tone } from "@/components/section";
import { cn } from "@/lib/utils";

/**
 * Phone-only prev/next arrows on a carousel card's left and right edges.
 * Sticky top + bottom at mid-screen keeps them following the middle of the
 * screen while the card scrolls past, clamped to the card. Place inside a
 * `relative` wrapper the size of the card. Each 36px button sits half outside
 * the card, so it only covers the card's 24px side padding — never its text.
 */
export function SideArrows({ tone, onPrev, onNext }: { tone: Tone; onPrev: () => void; onNext: () => void }) {
  const dark = tone === "dark";
  const button = cn(
    "pointer-events-auto grid size-9 cursor-pointer place-items-center rounded-full border shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
    dark ? "border-gold/40 bg-panel/90 text-gold active:bg-gold active:text-ink" : "border-gold-deep/40 bg-paper/90 text-gold-deep active:bg-gold-deep active:text-paper",
  );

  return (
    <div className="pointer-events-none absolute inset-x-0 inset-y-6 z-10 md:hidden">
      <div className="sticky top-[calc(50dvh-18px)] bottom-[calc(50dvh-18px)] flex justify-between">
        <button type="button" className={cn(button, "-ml-[18px]")} aria-label="Previous card" onClick={onPrev}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" className={cn(button, "-mr-[18px]")} aria-label="Next card" onClick={onNext}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** Row of dots; the active one is filled. Each dot jumps to its card. */
export function CarouselDots({
  count,
  active,
  onSelect,
  tone,
  labels,
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  tone: Tone;
  labels?: readonly string[];
}) {
  return (
    <div className="flex items-center">
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          className={cn("grid size-9 cursor-pointer place-items-center rounded-full focus-visible:outline-2", tone === "dark" ? "text-gold" : "text-gold-deep")}
          aria-label={`Show card ${index + 1}${labels?.[index] ? `: ${labels[index]}` : ""}`}
          aria-current={index === active ? "true" : undefined}
          onClick={() => onSelect(index)}
        >
          <span className={cn("size-2.5 rounded-full border border-current transition-colors", index === active && "bg-current")} />
        </button>
      ))}
    </div>
  );
}
