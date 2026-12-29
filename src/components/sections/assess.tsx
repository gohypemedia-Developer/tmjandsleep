"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { ArrowButton } from "@/components/ui-brand/arrow-button";
import { assessSteps } from "@/content/tmj";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Assess() {
  const [openStep, setOpenStep] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <Section tone="light" id="diagnosis">
      <div className="container-site grid gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading tone="light" eyebrow="Our process" title="What happens at your" accent="jaw pain assessment" />
          <Reveal className="copy mt-5">
            <p className="text-ink">We start with what is troubling you most.</p>
            <p>That might be pain with meals, a jaw that locks, headaches that interrupt work, or symptoms that disturb sleep.</p>
            <p>
              <Rich text="The assessment brings your history and examination together to identify the likely source and decide what to do next. [8,16]" />
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-6">
            <figure className="group overflow-hidden rounded-2xl bg-paper ring-1 ring-ink/[0.06]">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src="/images/limited-opening.png"
                  alt="Clinician measuring how far a patient can open their mouth"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-(--ease-soft) group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="eyebrow px-5 py-3 text-[11px] text-ink-soft">Checking jaw movement during the examination</figcaption>
            </figure>
          </Reveal>
        </div>

        <div>
          <RevealGroup className="space-y-2.5">
            {assessSteps.map((s, i) => {
              const isOpen = openStep === i;
              const triggerId = `assess-trigger-${i}`;
              const panelId = `assess-content-${i}`;
              return (
                <RevealItem
                  key={s.title}
                  className={cn(
                    "overflow-hidden rounded-xl bg-paper ring-1 transition-[box-shadow,ring-color] duration-300",
                    isOpen ? "ring-gold-deep/40" : "ring-ink/[0.06]",
                  )}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenStep((prev) => (prev === i ? null : i))}
                      className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left md:px-6 md:py-4"
                    >
                      <span className="font-display text-[19px] text-gold-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="type-h4 flex-1 font-display leading-tight text-ink">{s.title}</span>
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-md transition-colors duration-300",
                          isOpen ? "bg-gold text-ink" : "bg-ink text-cream",
                        )}
                      >
                        <Plus className={cn("size-4 transition-transform duration-300", isOpen && "rotate-45")} />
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
                      className="copy px-5 pb-5 md:pr-14 md:pl-[56px]"
                    >
                      {s.body.map((p) => (
                        <p key={p}>
                          <Rich text={p} />
                        </p>
                      ))}
                      {s.list && (
                        <ul className="mt-2.5 space-y-1.5">
                          {s.list.map((li) => (
                            <li key={li} className="type-body flex gap-3">
                              <span aria-hidden className="mt-[0.75em] h-px w-4 shrink-0 bg-gold-deep" />
                              {li}
                            </li>
                          ))}
                        </ul>
                      )}
                      {s.after?.map((p) => (
                        <p key={p} className="mt-3">
                          {p}
                        </p>
                      ))}
                    </motion.div>
                  </motion.div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal className="mt-5 rounded-2xl bg-ink p-6 text-cream md:p-7">
            <p className="type-quote">Ready to find out what is causing your jaw pain?</p>
            <p className="type-body mt-1.5 text-cream/75">
              Book online or call {site.phoneDisplay}. <strong className="font-bold text-cream">No referral needed.</strong>
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <ArrowButton href={site.bookingHref}>Book Online</ArrowButton>
              <ArrowButton href={site.phoneHref} tone="dark">
                Call {site.phoneDisplay}
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
