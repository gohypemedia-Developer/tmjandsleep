"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { faqs } from "@/content/tmj";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function FaqColumn({
  items,
  offset,
  openIndex,
  onToggle,
  reduce,
}: {
  items: typeof faqs;
  offset: number;
  openIndex: number | null;
  onToggle: (index: number) => void;
  reduce: boolean | null;
}) {
  return (
    <div className="space-y-2.5">
      {items.map((f, idx) => {
        const i = offset + idx;
        const isOpen = openIndex === i;
        const triggerId = `faq-trigger-${i}`;
        const panelId = `faq-content-${i}`;
        return (
          <div
            key={f.q}
            className={cn(
              "overflow-hidden rounded-xl bg-paper ring-1 transition-[box-shadow,ring-color] duration-300",
              isOpen ? "ring-gold-deep/65" : "ring-ink/10",
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onToggle(i)}
                className="flex w-full cursor-pointer items-center gap-3.5 px-4 py-3.5 text-left md:px-5"
              >
                <span className="font-display text-[16px] text-gold-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-display text-[17px] leading-snug text-ink md:text-[18px]">{f.q}</span>
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-200",
                    isOpen ? "bg-gold-deep text-cream" : "bg-beige text-ink",
                  )}
                >
                  {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                </span>
              </button>
            </h3>

            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              inert={!isOpen || undefined}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <motion.div
                initial={false}
                animate={
                  isOpen
                    ? { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }
                    : { opacity: 0, y: 14, clipPath: "inset(0% 0% 100% 0%)" }
                }
                transition={reduce ? { duration: 0 } : { duration: 0.65, ease: EASE, delay: isOpen ? 0.08 : 0 }}
                className="mx-4 border-t border-ink/10 pt-3 pb-4 pl-[30px] md:mx-5"
              >
                <p className="type-note text-ink-soft">
                  <Rich text={f.a} />
                </p>
              </motion.div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/** "Frequently asked questions" — simple 20-item 2-column FAQ; all answers stay in SSR HTML for SEO. */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const reduce = useReducedMotion();

  const mid = Math.ceil(faqs.length / 2);
  const left = faqs.slice(0, mid);
  const right = faqs.slice(mid);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <Section tone="light" id="faq">
      <div className="container-site">
        <SectionHeading align="center" tone="light" eyebrow="Your questions" title="Jaw pain and TMJ:" accent="frequently asked questions" />

        <Reveal className="mt-7 grid gap-2.5 lg:mt-8 lg:grid-cols-2 lg:items-start lg:gap-4">
          <FaqColumn items={left} offset={0} openIndex={openIndex} onToggle={toggle} reduce={reduce} />
          <div className={cn(!showAllMobile && "max-lg:hidden")}>
            <FaqColumn items={right} offset={mid} openIndex={openIndex} onToggle={toggle} reduce={reduce} />
          </div>
        </Reveal>

        <div className="mt-5 flex justify-center lg:hidden">
          <button
            type="button"
            aria-expanded={showAllMobile}
            onClick={() => setShowAllMobile((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-[13.5px] font-bold text-cream transition-colors hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span>{showAllMobile ? "Show less" : "Read more"}</span>
            <ChevronDown className={cn("size-4 transition-transform duration-300", showAllMobile && "rotate-180")} />
          </button>
        </div>
      </div>
    </Section>
  );
}
