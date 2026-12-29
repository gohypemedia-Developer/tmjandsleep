"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Minus, Plus, Search, X } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { faqs } from "@/content/tmj";
import { cn } from "@/lib/utils";

const INITIAL_COUNT = 6;
const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES = [
  { id: "symptoms", label: "Symptoms & Causes", indices: [0, 2, 3, 4, 5, 13, 18, 19] },
  { id: "assessment", label: "Assessment & Visits", indices: [1, 7, 8, 14, 16] },
  { id: "treatment", label: "Treatment & Recovery", indices: [6, 11, 12, 17] },
  { id: "fees", label: "Fees & Insurance", indices: [9, 10, 15] },
] as const;

type TabId = "all" | (typeof CATEGORIES)[number]["id"];

const TABS: { id: TabId; label: string; count: number }[] = [
  { id: "all", label: "All Questions", count: faqs.length },
  ...CATEGORIES.map((c) => ({ id: c.id as TabId, label: c.label, count: c.indices.length })),
];

const indexCategory = new Map<number, (typeof CATEGORIES)[number]["id"]>(
  CATEGORIES.flatMap((c) => c.indices.map((idx) => [idx, c.id] as const)),
);

/** "Frequently asked questions" — searchable, filterable single-column FAQ; all 20 Q&As stay in SSR HTML for SEO. */
export function Faq() {
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [openItems, setOpenItems] = useState<number[]>([0]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();

  const trimmed = query.trim().toLowerCase();

  const matchingIndices = useMemo(() => {
    return faqs
      .map((f, i) => ({ f, i }))
      .filter(({ f, i }) => {
        if (activeTab !== "all" && indexCategory.get(i) !== activeTab) return false;
        if (!trimmed) return true;
        return f.q.toLowerCase().includes(trimmed) || f.a.toLowerCase().includes(trimmed);
      })
      .map(({ i }) => i);
  }, [activeTab, trimmed]);

  const shouldCap = activeTab === "all" && !trimmed && !showAll;
  const visibleSet = useMemo(() => {
    const list = shouldCap ? matchingIndices.slice(0, INITIAL_COUNT) : matchingIndices;
    return new Set(list);
  }, [matchingIndices, shouldCap]);

  const hiddenMoreCount = shouldCap ? Math.max(0, matchingIndices.length - INITIAL_COUNT) : 0;

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    setActiveTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section tone="light" id="faq">
      <div className="container-site">
        <div className="mx-auto max-w-[820px]">
          <SectionHeading align="center" tone="light" eyebrow="Your questions" title="Jaw pain and TMJ:" accent="frequently asked questions" />

          <Reveal className="mt-6">
            {/* Search input */}
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/45" aria-hidden />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g. cost, headache, splint, sleep)..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-xl bg-paper py-2.5 pr-10 pl-10 text-[14.5px] text-ink ring-1 ring-ink/12 placeholder:text-ink/45 focus:ring-2 focus:ring-gold-deep focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-ink/50 hover:bg-ink/5 hover:text-ink"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* Category pills — single line */}
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="mt-3 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {TABS.map((tab, index) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id !== "all") setShowAll(false);
                    }}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={cn(
                      "inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                      selected
                        ? "bg-gold-deep text-cream ring-1 ring-gold-deep"
                        : "bg-paper text-ink-soft ring-1 ring-ink/12 hover:text-ink hover:ring-gold-deep/45",
                    )}
                  >
                    <span>{tab.label}</span>
                    <span className={cn("tabular-nums", selected ? "text-cream/85" : "text-ink/50")}>({tab.count})</span>
                  </button>
                );
              })}
            </div>

            {/* Expand all / Collapse all */}
            <div className="mt-3 flex items-center gap-3 text-[13px] font-bold">
              <button
                type="button"
                onClick={() => setOpenItems(Array.from(visibleSet))}
                className="cursor-pointer text-gold-deep transition-colors hover:text-ink"
              >
                Expand all
              </button>
              <span aria-hidden className="text-ink/20">
                |
              </span>
              <button
                type="button"
                onClick={() => setOpenItems([])}
                className="cursor-pointer text-ink-soft transition-colors hover:text-ink"
              >
                Collapse all
              </button>
            </div>

            {/* FAQ list — all 20 Q&As remain in SSR HTML */}
            <div className="mt-4 space-y-2.5">
              {faqs.map((f, i) => {
                const isVisible = visibleSet.has(i);
                const isOpen = openItems.includes(i);
                const triggerId = `faq-trigger-${i}`;
                const panelId = `faq-content-${i}`;
                return (
                  <div
                    key={f.q}
                    hidden={!isVisible}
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
                        onClick={() => toggleItem(i)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left md:px-6"
                      >
                        <span className="font-display text-[18px] leading-snug text-ink md:text-[19.5px]">{f.q}</span>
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
                        className="mx-5 border-t border-ink/10 pt-3.5 pb-5 md:mx-6"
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

            {matchingIndices.length === 0 && (
              <div className="mt-4 rounded-xl bg-paper px-6 py-8 text-center ring-1 ring-ink/10">
                <p className="type-body text-ink-soft">No questions matched &ldquo;{query}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveTab("all");
                  }}
                  className="mt-3 cursor-pointer text-[13.5px] font-bold text-gold-deep underline underline-offset-4 hover:text-ink"
                >
                  Show all questions
                </button>
              </div>
            )}

            {/* Read more button */}
            {(hiddenMoreCount > 0 || (activeTab === "all" && !trimmed && showAll)) && (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  aria-expanded={showAll}
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-paper px-6 py-2.5 text-[13.5px] font-bold text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span>{showAll ? "Show fewer FAQs" : `Read more FAQs (${hiddenMoreCount} more)`}</span>
                  <ChevronDown className={cn("size-3.5 transition-transform duration-300", showAll && "rotate-180")} />
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
