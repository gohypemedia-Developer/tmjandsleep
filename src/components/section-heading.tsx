"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Tone } from "@/components/section";

type Props = {
  eyebrow: string;
  title: string;
  /** Emphasised tail — shown in the accent colour */
  accent?: string;
  as?: "h1" | "h2";
  tone?: Tone;
  align?: "left" | "center";
  className?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fade: Variants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };
const rise: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } } };

/** Standard section header: small eyebrow + uppercase display heading. */
export function SectionHeading({ eyebrow, title, accent, as: Tag = "h2", tone = "dark", align = "left", className }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={group}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={cn(align === "center" && "text-center", className)}
    >
      <motion.p variants={fade} className={cn("eyebrow", tone === "dark" ? "text-gold" : "text-gold-deep")}>
        {eyebrow}
      </motion.p>
      <motion.div variants={rise} className="mt-2.5">
        <Tag className={cn("display type-h2 break-words", tone === "dark" ? "text-cream" : "text-ink")}>
          {title}
          {accent && (
            <>
              {" "}
              <span className={tone === "dark" ? "text-gold" : "text-gold-deep"}>{accent}</span>
            </>
          )}
        </Tag>
      </motion.div>
    </motion.div>
  );
}
