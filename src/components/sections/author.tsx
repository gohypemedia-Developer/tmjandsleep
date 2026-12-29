"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { byline, references } from "@/content/tmj";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** "About the author" + expandable reference list (targets of the [n] citation links). */
export function Author() {
  const [isOpen, setIsOpen] = useState(false);
  const refBox = useRef<HTMLDivElement>(null);
  const hasPreviewed = useRef(false);
  const userControlled = useRef(false);
  const timerRef = useRef<number>(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const openForRef = () => {
      if (window.location.hash.startsWith("#ref-")) {
        window.clearTimeout(timerRef.current);
        userControlled.current = true;
        setIsOpen(true);
      }
    };
    const onForceOpen = () => {
      window.clearTimeout(timerRef.current);
      userControlled.current = true;
      setIsOpen(true);
    };
    openForRef();
    window.addEventListener("hashchange", openForRef);
    window.addEventListener("references:open", onForceOpen);
    return () => {
      window.removeEventListener("hashchange", openForRef);
      window.removeEventListener("references:open", onForceOpen);
    };
  }, []);

  // Open briefly on first visit so users see there are references inside, then close smoothly
  useEffect(() => {
    const el = refBox.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasPreviewed.current || userControlled.current) return;
        hasPreviewed.current = true;
        setIsOpen(true);
        timerRef.current = window.setTimeout(() => {
          if (!userControlled.current) setIsOpen(false);
        }, 2400);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const toggle = () => {
    window.clearTimeout(timerRef.current);
    userControlled.current = true;
    setIsOpen((prev) => !prev);
  };

  return (
    <Section tone="light" id="author">
      <div className="container-site">
        <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr] lg:gap-12">
          <Reveal>
            <figure className="overflow-hidden rounded-2xl bg-paper ring-1 ring-ink/[0.06]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/dr-manish-shah.jpg"
                  alt="Dr Manish Shah, dentist and medical practitioner in Sydney"
                  fill
                  sizes="(min-width: 1024px) 280px, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="px-5 py-4">
                <p className="type-h4 font-display text-ink">Dr Manish Shah</p>
                <p className="eyebrow mt-1 text-[11px] text-gold-deep">BDS (Hons), MBBS, MMed (Sleep Medicine)</p>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <SectionHeading tone="light" eyebrow="Clinically reviewed" title="About the" accent="author" />
            <Reveal className="copy mt-5">
              <p className="type-lead text-ink">
                Dr Manish Shah holds BDS (Hons), MBBS and MMed (Sleep Medicine) qualifications. He graduated in dentistry with honours from the University of
                Sydney in 1998 and completed his medical degree in 2005.
              </p>
              <p>His clinical interests include jaw and craniofacial pain, snoring, obstructive sleep apnoea and dental sleep medicine.</p>
              <p>
                <strong className="font-bold text-ink">AHPRA registration:</strong>{" "}
                <Rich text={`[${byline.ahpra}](${site.ahpraRegisterHref})`} /> — see the AHPRA public register.
              </p>
            </Reveal>

            <Reveal className="mt-6 rounded-lg border-l-2 border-gold-deep bg-paper type-note px-5 py-4 text-ink-soft">
              Clinically reviewed by {byline.reviewer}, at {byline.where}. AHPRA registration: {byline.ahpra}.{" "}
              <strong className="font-bold text-ink">Last reviewed: {byline.lastReviewed}.</strong>
            </Reveal>
          </div>
        </div>

        {/* Expandable References — all 25 items remain in SSR HTML; auto-opens briefly on visit & on #ref-n click */}
        <div ref={refBox} id="references" className="mt-7 border-t border-ink/10 pt-5">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="references-list"
            onClick={toggle}
            className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl bg-paper px-5 py-3.5 text-left ring-1 ring-ink/[0.08] transition-colors hover:ring-gold-deep/40 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <h2 className="eyebrow text-gold-deep">References</h2>
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-ink text-cream">
              <ChevronDown className={cn("size-4 transition-transform duration-300", isOpen && "rotate-180")} />
            </span>
          </button>

          <motion.div
            id="references-list"
            aria-hidden={!isOpen}
            inert={!isOpen || undefined}
            initial={false}
            animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <ol className="mt-6 grid gap-x-10 gap-y-2.5 type-fine text-ink-soft md:grid-cols-2">
              {references.map((r, i) => (
                <li key={r.text} id={`ref-${i + 1}`} className="flex scroll-mt-32 gap-3 rounded-md px-1.5 py-0.5 target:bg-gold/25">
                  <span className="w-6 shrink-0 text-right font-bold text-ink tabular-nums">{i + 1}.</span>
                  <span>
                    {r.text}{" "}
                    {r.url && (
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold whitespace-nowrap text-gold-deep underline-offset-2 hover:underline"
                      >
                        Source
                        <ExternalLink className="size-3" />
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
