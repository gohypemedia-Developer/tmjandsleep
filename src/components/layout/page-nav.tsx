"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";

export type PageSection = { id: string; label: string };

const EASE = [0.22, 1, 0.36, 1] as const;
/** How long the mobile pill shows its label before collapsing. */
const PEEK_MS = 3000;

/**
 * Floating "On this page" navigator for long article pages. Appears once the
 * hero has scrolled away, shows the section being read, and opens a list of
 * the page's sections (the old header pill, moved out so the header can carry
 * the site menu).
 */
export function PageNav({ sections }: { sections: readonly PageSection[] }) {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState<number>(-1);
  const [open, setOpen] = useState(false);
  // Mobile: the pill shows its label briefly, then shrinks to the round button
  const [isMobile, setIsMobile] = useState(false);
  const [peek, setPeek] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const hasAutoOpened = useRef(false);
  const lenis = useLenis();

  useEffect(() => {
    let raf = 0;
    const check = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        const heroGone = !hero || hero.getBoundingClientRect().bottom <= window.innerHeight * 0.4;
        // Hide again over the footer
        const footer = document.querySelector("footer");
        const atFooter = !!footer && footer.getBoundingClientRect().top < window.innerHeight * 0.85;
        setVisible(heroGone && !atFooter);

        const line = window.innerHeight * 0.4;
        let found = -1;
        sections.forEach((s, i) => {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= line) found = i;
        });
        setCurrent(found);
      });
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [sections]);

  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  // Auto-open the section list for 3s the first time PageNav appears
  useEffect(() => {
    if (!visible || hasAutoOpened.current) return;
    hasAutoOpened.current = true;
    setOpen(true);
    const t = window.setTimeout(() => setOpen(false), 4000);
    return () => window.clearTimeout(t);
  }, [visible]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Expand for 3s whenever the pill appears or the section changes, then collapse
  useEffect(() => {
    if (!visible) return;
    setPeek(true);
    const t = window.setTimeout(() => setPeek(false), PEEK_MS);
    return () => window.clearTimeout(t);
  }, [visible, current]);

  const expanded = !isMobile || peek || open;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -96, duration: 1.2 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const label = current >= 0 ? sections[current].label : "Contents";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={root}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6"
        >
          <AnimatePresence>
            {open && (
              <motion.nav
                id="page-nav-list"
                aria-label="On this page"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="absolute right-0 bottom-full mb-2 max-h-[70vh] w-[260px] origin-bottom-right overflow-y-auto rounded-2xl bg-[#2b2b2b]/95 p-2 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md"
              >
                <p className="eyebrow px-3 pt-2 pb-1.5 text-[10.5px] text-gold">On this page</p>
                <ul>
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          go(s.id);
                        }}
                        aria-current={i === current ? "location" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2 text-[14.5px] transition-colors",
                          i === current ? "bg-gold font-bold text-ink" : "text-white/80 hover:bg-white/10 hover:text-white",
                        )}
                      >
                        <span className={cn("w-5 text-[12px] tabular-nums", i === current ? "text-ink/60" : "text-white/40")}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="page-nav-list"
            onClick={() => setOpen((o) => !o)}
            aria-label={`On this page: ${label}`}
            className={cn(
              "flex h-12 items-center rounded-full bg-[#2b2b2b]/95 pr-2 text-[14px] text-white shadow-[0_14px_32px_-16px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[padding,background-color] duration-500 ease-(--ease-soft) hover:bg-black",
              expanded ? "pl-5" : "pl-2",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "flex items-center gap-3 overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-500 ease-(--ease-soft)",
                expanded ? "mr-3 max-w-[300px] opacity-100" : "mr-0 max-w-0 opacity-0",
              )}
            >
              <span className="text-white/55">On this page</span>
              <span className="max-w-[140px] truncate font-bold">{label}</span>
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-ink">
              <ChevronUp className={cn("size-4 transition-transform duration-300", !open && "rotate-180")} />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
