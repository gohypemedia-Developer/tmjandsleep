import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { SwipeCards } from "@/components/swipe-cards";
import { cn } from "@/lib/utils";

const cards = [
  {
    image: "/images/stress-story/jaw-clenching.webp",
    position: "24% center",
    eyebrow: "Stress & Jaw Clenching",
    title: "Yes.",
    body: "Stress may contribute to daytime clenching and jaw bracing. Persistent pain can also disrupt sleep and mood. [19,20]",
    accent: "dark" as const,
  },
  {
    image: "/images/stress-story/pain-is-real.webp",
    position: "77% center",
    eyebrow: "Without you noticing",
    title: "Concentrating, driving, or working under pressure",
    body: "These can trigger clenching or jaw bracing without you noticing. Stress and anxiety may contribute. [20]",
    accent: "panel" as const,
  },
  {
    image: "/images/stress-story/interacting-factors.webp",
    position: "65% center",
    eyebrow: "A simple habit",
    title: "Check your jaw a few times a day.",
    body: "At rest, let the muscles soften and keep your teeth slightly apart.",
    accent: "panel" as const,
  },
  {
    image: "/images/stress-story/personalized-care.webp",
    position: "76% center",
    title: "Support alongside treatment",
    body: "If stress is part of the pattern, support for it can sit alongside jaw treatment and a proper assessment of your pain. [19]",
    accent: "gold" as const,
  },
];

/** "Daytime clenching — Can stress contribute to jaw pain?" — mobile swipe slider, desktop 2×2 grid. */
export function StressStory() {
  return (
    <Section tone="dark">
      <div className="container-site">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Daytime Clenching" title="Can stress contribute" accent="to jaw pain?" />
          <p className="eyebrow flex items-center justify-end gap-1.5 text-[11px] text-gold md:hidden" aria-hidden="true">
            <span>Swipe</span>
            <ArrowRight className="size-3.5" />
          </p>
        </div>

        <RevealGroup className="mt-6 lg:mt-10">
          <SwipeCards label="Stress and daytime clenching" tone="dark">
            {cards.map((card) => (
              <RevealItem
                key={card.title}
                className={cn(
                  "group relative w-full shrink-0 snap-start overflow-hidden rounded-2xl ring-1",
                  card.accent === "gold"
                    ? "bg-[linear-gradient(155deg,#252218_0%,#191815_100%)] ring-gold/40"
                    : card.accent === "dark"
                      ? "bg-ink ring-gold/25"
                      : "bg-panel ring-cream/10",
                )}
              >
                <div className="grid h-full sm:grid-cols-[140px_1fr] lg:grid-cols-[170px_1fr]">
                  <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:h-full">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 86vw, 170px"
                      className="object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.04]"
                      style={{ objectPosition: card.position }}
                    />
                    <div className="absolute inset-0 bg-ink/20" />
                  </div>
                  <div className="flex flex-col justify-center p-6">
                    {card.eyebrow && <p className="eyebrow text-[11px] text-gold">{card.eyebrow}</p>}
                    <h3 className={cn("type-h4 font-display leading-snug text-cream", card.eyebrow && "mt-2")}>{card.title}</h3>
                    <p className="type-note mt-2 text-cream/80">
                      <Rich text={card.body} />
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </SwipeCards>
        </RevealGroup>
      </div>
    </Section>
  );
}
