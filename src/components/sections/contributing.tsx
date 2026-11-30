import Image from "next/image";
import { CalendarDays, Phone, TriangleAlert } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { SwipeCards } from "@/components/swipe-cards";
import { JawOrbit } from "@/components/jaw-orbit";
import { reliefTips, urgentCare } from "@/content/tmj";
import { cn } from "@/lib/utils";

const { emergency, sameDay } = urgentCare;

/** Shared card shell + panel colours (the same-day tab must match the panel top exactly). */
const CARD =
  "group relative flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-[22px] bg-[#1c1c1e] ring-1 ring-gold/25 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(220,192,114,0.3)] hover:ring-gold/45";
const PANEL_TOP = "#232325";
const PANEL = "bg-[linear-gradient(180deg,#232325_0%,#1c1c1e_55%)]";
const SIDES = "px-6 sm:px-8 md:px-10";

/** Glowing red emergency beacon with radiating beams */
function EmergencySiren({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative flex size-14 shrink-0 items-center justify-center", className)}>
      <div className="absolute inset-1 rounded-full bg-[#e50914]/35 blur-lg" />
      <svg viewBox="0 0 52 52" fill="none" className="relative size-12 drop-shadow-[0_0_14px_rgba(229,9,20,0.85)]">
        {/* beams */}
        <path d="M14 13L9.5 8.5M38 13l4.5-4.5M26 8V2.5M8 25H3M49 25h-5" stroke="#ff5a5f" strokeWidth="2" strokeLinecap="round" />
        {/* dome */}
        <path d="M16 38V28a10 10 0 0 1 20 0v10" fill="url(#siren-dome)" />
        <path d="M21 27.5a5 5 0 0 1 4-4.8" stroke="#ffd0d2" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
        {/* base */}
        <rect x="12" y="38" width="28" height="6" rx="1.6" fill="#3a3a3d" />
        <rect x="12" y="38" width="28" height="2" rx="1" fill="#55555a" />
        <defs>
          <linearGradient id="siren-dome" x1="26" y1="18" x2="26" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff6b70" />
            <stop offset="1" stopColor="#c8070f" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** Gold outline tooth with a soft glow */
function ToothIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      fill="none"
      className={cn("size-11 shrink-0 text-gold drop-shadow-[0_0_10px_rgba(220,192,114,0.55)] sm:size-12", className)}
    >
      <path
        d="M24 9.5c-2.6-1.9-5.4-3-8.6-2.4C10 8 7.3 12.6 8.2 18.2c.6 3.6 2.4 6.2 3.3 9.6 1 3.8 1.2 7.6 2.2 11.2.6 2.2 1.6 3.6 3 3.6 1.6 0 2.4-1.6 2.9-4l1-5c.4-1.8 1.6-3 3.4-3s3 1.2 3.4 3l1 5c.5 2.4 1.3 4 2.9 4 1.4 0 2.4-1.4 3-3.6 1-3.6 1.2-7.4 2.2-11.2.9-3.4 2.7-6 3.3-9.6.9-5.6-1.8-10.2-7.2-11.1-3.2-.6-6 .5-8.6 2.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CardTitle({ title, accent, tail }: { title: string; accent: string; tail: string }) {
  return (
    <h3 className="type-h4 font-display leading-[1.25] text-cream">
      {title}
      <br />
      <span className="text-gold">{accent}</span> {tail}
    </h3>
  );
}

function CardBody({ items, note }: { items: string[]; note: string }) {
  return (
    <>
      <div aria-hidden className="mt-5 h-px w-20 bg-gradient-to-r from-gold/80 to-gold/20 sm:mt-6" />

      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className="type-note flex gap-3 text-cream/80 sm:gap-3.5">
            <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-gold sm:w-4" />
            <span>
              <Rich text={item} />
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6 sm:pt-7">
        <p className="type-note flex gap-3 border-t border-cream/10 pt-5 text-cream/85">
          <TriangleAlert className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.75} />
          <span>
            <Rich text={note} />
          </span>
        </p>
      </div>
    </>
  );
}

/*
 * Vertical rhythm shared by both cards so the badges and titles line up:
 *   emergency: red header 172px, panel overlaps it by 28px, badge row 32px from panel top
 *   same-day:  photo 242px, panel overlaps by 28px, a 44px tab rises above it holding the badge
 */
function EmergencyCard() {
  return (
    <RevealItem className={CARD}>
      <div className="relative h-[172px] overflow-hidden bg-[linear-gradient(170deg,#f2474d_0%,#e31e24_45%,#b80d14_100%)]">
        <div aria-hidden className="absolute -top-16 -left-10 size-56 rounded-full bg-white/15 blur-2xl" />
        <div className={cn("relative flex h-[144px] items-center gap-4 sm:gap-5", SIDES)}>
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_10px_25px_-8px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-rotate-12 sm:size-16">
            <Phone className="size-6 fill-[#e31e24] text-[#e31e24] sm:size-7" strokeWidth={1.5} />
          </span>
          <span className="font-sans text-[48px] leading-none font-black tracking-tight text-white sm:text-[58px]">000</span>
          <span className="text-[13px] leading-snug text-white/90">
            In an emergency call
            <br />
            <strong className="text-[14px] font-bold text-white">Triple Zero (000)</strong>
          </span>
        </div>
      </div>

      <div className={cn("relative -mt-7 flex flex-1 flex-col rounded-t-[26px] pt-8 pb-6 sm:pb-8 md:pb-10", PANEL, SIDES)}>
        <div className="flex h-8 items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e31e24]/15 py-1.5 pr-3.5 pl-1.5 ring-1 ring-[#e31e24]/55">
            <span aria-hidden className="flex size-[18px] items-center justify-center rounded-full bg-[#e31e24] text-[11px] leading-none font-black text-white">
              !
            </span>
            <span className="eyebrow text-[11px] text-[#ffd5d6]">{emergency.label}</span>
          </span>
          <EmergencySiren className="-mr-2" />
        </div>

        <div className="mt-6">
          <CardTitle title={emergency.title} accent={emergency.accent} tail={emergency.tail} />
        </div>
        <CardBody items={emergency.items} note={emergency.note} />
      </div>
    </RevealItem>
  );
}

function SameDayCard() {
  return (
    <RevealItem className={CARD}>
      <div className="relative h-[242px] overflow-hidden bg-panel">
        <Image
          src={sameDay.image.src}
          alt={sameDay.image.alt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover object-[50%_28%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
      </div>

      <div className={cn("relative -mt-7 flex flex-1 flex-col rounded-tr-[26px] pt-[18px] pb-6 sm:pb-8 md:pb-10", PANEL, SIDES)}>
        {/* Folder tab rising above the panel, holding the badge */}
        <div
          className={cn("absolute bottom-full left-0 flex h-11 w-[176px] items-center rounded-tr-[22px] sm:w-[192px] md:w-[208px]", "pl-6 sm:pl-8 md:pl-10")}
          style={{ background: PANEL_TOP }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1.5 ring-1 ring-gold/55">
            <CalendarDays className="size-3.5 text-gold" strokeWidth={2} />
            <span className="eyebrow text-[11px] text-gold">{sameDay.label}</span>
          </span>
        </div>
        {/* Concave fillet where the tab meets the panel */}
        <div
          aria-hidden
          className="absolute bottom-full left-[176px] size-[22px] sm:left-[192px] md:left-[208px]"
          style={{ background: `radial-gradient(circle at 100% 0, transparent 21.5px, ${PANEL_TOP} 22px)` }}
        />

        <div className="mt-6 flex items-start justify-between gap-4">
          <CardTitle title={sameDay.title} accent={sameDay.accent} tail={sameDay.tail} />
          <ToothIcon className="mt-1" />
        </div>
        <CardBody items={sameDay.items} note={sameDay.note} />
      </div>
    </RevealItem>
  );
}

/* ---------------- Relief ---------------- */

function ReliefCard() {
  return (
    <Reveal className="relative mt-5 overflow-hidden rounded-[28px] bg-[radial-gradient(120%_90%_at_18%_45%,rgba(220,192,114,0.12)_0%,rgba(20,20,21,0)_55%),linear-gradient(160deg,#1d1d1f_0%,#131314_70%)] ring-1 ring-gold/40 shadow-[0_50px_120px_-50px_rgba(220,192,114,0.45)] md:mt-8">
      {/* dot grid */}
      <div aria-hidden className="absolute top-6 right-6 hidden grid-cols-6 gap-2 sm:grid md:top-7 md:right-7">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className="size-1 rounded-full bg-gold/35" />
        ))}
      </div>
      {/* sweeping arc */}
      <svg aria-hidden viewBox="0 0 200 140" fill="none" className="absolute right-0 bottom-0 w-[160px] sm:w-[200px]">
        <path d="M30 140C70 120 140 90 200 0" stroke="url(#relief-arc)" strokeWidth="1.2" />
        <defs>
          <linearGradient id="relief-arc" x1="30" y1="140" x2="200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#dcc072" stopOpacity="0" />
            <stop offset="1" stopColor="#dcc072" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative grid items-center gap-6 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
        <JawOrbit className="w-[260px] sm:w-[300px] lg:w-full lg:max-w-[340px]" />

        <div>
          <h2 className="type-h3 font-display leading-[1.15] text-cream">
            How to Relieve <span className="text-gold">Jaw Pain</span> at Home
          </h2>
          <p className="type-note mt-3 text-cream/75">
            <Rich text="For mild discomfort without warning signs, reduce the strain on your jaw while you monitor symptoms or arrange care. [1,2]" />
          </p>

          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {reliefTips.map((tip, i) => (
              <li
                key={tip}
                className="flex items-center gap-3 rounded-[22px] bg-white/[0.03] py-2.5 pr-4 pl-2.5 ring-1 ring-cream/10 transition-colors duration-300 hover:bg-gold/[0.06] hover:ring-gold/40"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-[12px] font-bold text-gold tabular-nums ring-1 ring-gold/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[14.5px] leading-[1.45] text-cream">{tip}</span>
              </li>
            ))}
          </ol>

          <p className="type-body mt-6 rounded-lg border-l-2 border-gold bg-[linear-gradient(90deg,rgba(220,192,114,0.13),rgba(220,192,114,0.03))] px-5 py-4 text-cream/90 sm:px-6 sm:py-5">
            <Rich text="Ask a pharmacist, dentist or doctor whether short-term pain relief is suitable for you. If pain keeps returning, disrupts eating or sleep, or needs repeated medication, have it assessed. [2,7]" />
          </p>
          <p className="type-note mt-4 text-cream/70">
            Softer food is a temporary adjustment. Ask how to return to your usual diet and comfortable jaw movement as symptoms allow.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/** "When jaw pain needs urgent care" + "How to relieve jaw pain at home" */
export function Contributing() {
  return (
    <Section tone="dark" id="urgent-care">
      <div className="container-site">
        {/* Intro: heading | divider | copy */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-0">
          <SectionHeading eyebrow="Warning signs" title="When jaw pain needs" accent="urgent care" className="lg:pr-16" />
          <Reveal className="copy lg:border-l lg:border-cream/15 lg:pt-9 lg:pl-16">
            <p className="type-quote text-cream">Most jaw pain is not an emergency.</p>
            <p>
              A sudden change, severe headache or unusual combination of symptoms needs prompt attention—even if you already have a jaw problem.
            </p>
          </Reveal>
        </div>

        {/* Emergency | same-day — swipeable slides on phones */}
        <RevealGroup className="mt-12 md:mt-16 lg:mt-20">
          <SwipeCards label="Urgent care warning signs">
            <EmergencyCard />
            <SameDayCard />
          </SwipeCards>
        </RevealGroup>

        <ReliefCard />
      </div>
    </Section>
  );
}
