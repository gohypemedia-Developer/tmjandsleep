"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/* Ring geometry (300×300 box): a wide ellipse, drawn as a path so dots can travel along it */
const RING = "M25 150a125 50 0 1 0 250 0a125 50 0 1 0-250 0";
const RINGS = [
  { id: "a", tilt: -16, dur: 9, reverse: false },
  { id: "b", tilt: 16, dur: 12, reverse: true },
];
/** Dots per ring: shape + head start (fraction of a lap) */
const DOTS = [
  { kind: "streak", at: 0 },
  { kind: "streak", at: 0.5 },
  { kind: "spark", at: 0.25 },
] as const;

function Dot({ kind }: { kind: "streak" | "spark" }) {
  return kind === "streak" ? <ellipse rx="5.5" ry="2.2" fill="#fff6dc" /> : <circle r="2.2" fill="#fff6dc" />;
}

/**
 * One layer of rings. Two layers sandwich the profile: `back` draws the full rings
 * behind it; `front` redraws only the lower arcs over it, so the rings and their
 * dots pass behind the head and in front of the jaw and neck.
 */
function Rings({ layer, still }: { layer: "back" | "front"; still: boolean }) {
  return (
    <svg viewBox="0 0 300 300" fill="none" className="absolute inset-0 size-full overflow-visible">
      <defs>
        <linearGradient id={`ring-${layer}`} x1="25" y1="150" x2="275" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f6dc93" />
          <stop offset="0.5" stopColor="#c9a54e" stopOpacity="0.6" />
          <stop offset="1" stopColor="#f6dc93" />
        </linearGradient>
        <clipPath id={`lower-${layer}`}>
          <rect x="0" y="150" width="300" height="150" />
        </clipPath>
      </defs>

      {RINGS.map((r) => (
        <g key={r.id} transform={`rotate(${r.tilt} 150 150)`}>
          <g clipPath={layer === "front" ? `url(#lower-${layer})` : undefined}>
            <path d={RING} stroke={`url(#ring-${layer})`} strokeWidth="1.8" className="drop-shadow-[0_0_6px_rgba(232,200,120,0.75)]" />
            <g className="drop-shadow-[0_0_6px_rgba(255,230,160,1)]">
              {DOTS.map((d, i) => {
                if (still) {
                  // reduced motion: park the dots around the ring
                  const a = (r.reverse ? -1 : 1) * d.at * 2 * Math.PI + Math.PI;
                  return (
                    <g key={i} transform={`translate(${150 + 125 * Math.cos(a)} ${150 + 50 * Math.sin(a)})`}>
                      <Dot kind={d.kind} />
                    </g>
                  );
                }
                return (
                  <g key={i}>
                    <Dot kind={d.kind} />
                    <animateMotion
                      dur={`${r.dur}s`}
                      begin={`${-d.at * r.dur}s`}
                      repeatCount="indefinite"
                      rotate="auto"
                      path={RING}
                      keyPoints={r.reverse ? "1;0" : "0;1"}
                      keyTimes="0;1"
                      calcMode="linear"
                    />
                  </g>
                );
              })}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

const HEAD =
  "M38 18C54 10 76 16 82 34c2 6 2 10 4 14l6 10c1 2-1 4-4 4l-1 4c2 2 1 4-1 5v3c2 2 0 6-4 7-6 4-12 4-16 4v14H36c0-10-6-18-10-28-8-20-4-46 12-54Z";

/** Ivory face profile (facing right), jaw line traced in gold, calming ripples pulsing from the jaw joint */
function JawProfile({ className, still }: { className?: string; still: boolean }) {
  return (
    <svg viewBox="14 6 84 98" fill="none" className={cn("overflow-visible", className)}>
      <defs>
        <linearGradient id="profile-head" x1="20" y1="14" x2="96" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fffdf7" />
          <stop offset="0.5" stopColor="#efe3cb" />
          <stop offset="1" stopColor="#bfa47a" />
        </linearGradient>
        <radialGradient id="profile-joint" cx="0" cy="0" r="1" gradientTransform="matrix(16 0 0 16 57 62)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffe7a6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffe7a6" stopOpacity="0" />
        </radialGradient>
        {/* fade the neck out instead of ending on a hard cut */}
        <linearGradient id="profile-fade-g" x1="0" y1="84" x2="0" y2="101" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="profile-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
          <rect width="120" height="120" fill="url(#profile-fade-g)" />
        </mask>
      </defs>

      <path d={HEAD} fill="url(#profile-head)" mask="url(#profile-fade)" className="drop-shadow-[0_0_14px_rgba(232,200,120,0.45)]" />
      {/* ear */}
      <path d="M50 48c-4-2-8 2-6 7s5 6 7 4" stroke="#a88a5a" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
      {/* jaw line */}
      <path d="M80 82c-8 1-16-2-21-8s-3-10-2-12" stroke="#b8963f" strokeWidth="2.2" strokeLinecap="round" />
      {/* relief at the jaw joint */}
      <circle cx="57" cy="62" r="16" fill="url(#profile-joint)" />
      {still ? (
        <circle cx="57" cy="62" r="9" stroke="#c9a54e" strokeWidth="1.4" strokeOpacity="0.7" />
      ) : (
        [0, 1, 2].map((i) => (
          <circle
            key={i}
            cx="57"
            cy="62"
            r="13"
            stroke="#c9a54e"
            strokeWidth="1.4"
            className="animate-ripple"
            style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: `${i * 0.9}s` }}
          />
        ))
      )}
      <circle cx="57" cy="62" r="3" fill="#fff4d2" className="drop-shadow-[0_0_5px_rgba(255,220,140,1)]" />
    </svg>
  );
}

const SPARKS = [
  "top-[14%] left-[22%] size-1.5",
  "top-[22%] right-[8%] size-1",
  "bottom-[20%] left-[10%] size-1",
  "bottom-[10%] right-[32%] size-1",
  "top-[50%] left-[3%] size-[3px]",
];

/** Floating face profile (jaw joint glowing) inside two fixed, crossed gold rings with glowing dots travelling around them. */
export function JawOrbit({ className }: { className?: string }) {
  const still = !!useReducedMotion();
  return (
    <div aria-hidden className={cn("relative mx-auto aspect-square", className)}>
      <div className="absolute inset-[20%] rounded-full bg-gold/20 blur-3xl" />
      {SPARKS.map((s, i) => (
        <span
          key={s}
          className={cn("animate-twinkle absolute rounded-full bg-[#ffe9b0] shadow-[0_0_10px_3px_rgba(255,220,140,0.6)]", s)}
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}

      <Rings layer="back" still={still} />
      <div className="animate-float absolute top-[24%] left-[30%] h-[48%] w-[41%] drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]">
        <JawProfile className="size-full" still={still} />
      </div>
      <Rings layer="front" still={still} />
    </div>
  );
}
