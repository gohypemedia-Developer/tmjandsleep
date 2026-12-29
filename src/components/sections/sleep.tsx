import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { SwipeCards } from "@/components/swipe-cards";
import { cn } from "@/lib/utils";

const cards = [
  {
    label: "Sleep apnoea",
    title: "When sleep apnoea may be involved",
    image: { src: "/images/sleep-apnoea-airway.jpg", alt: "Normal breathing, snoring and obstructive sleep apnoea airway diagrams", fit: "contain" as const },
    body: [
      "Obstructive sleep apnoea causes repeated narrowing or closure of the airway during sleep. Signs include loud snoring, witnessed breathing pauses, waking unrefreshed and daytime sleepiness. [23,24]",
      "Sleep apnoea headache occurs on waking and often affects both sides with a pressing sensation. It may settle within four hours. These features alone do not establish the diagnosis: sleep apnoea must be confirmed and a causal link assessed. [22]",
      "Grinding does not automatically mean sleep apnoea, and sleep apnoea does not automatically mean grinding. Because the two can be related, report both sets of symptoms so neither is overlooked.",
    ],
  },
  {
    label: "Sleep study",
    title: "Assessing your sleep",
    image: { src: "/images/sleep-study.jpg", alt: "Patient wearing a home sleep study device in bed", fit: "cover" as const },
    body: [
      "If your history suggests a sleep disorder, a sleep study may be recommended at home or in a sleep clinic. The recordings depend on the type of study and may include breathing, oxygen levels and sleep measurements. [24]",
      "Dr Shah holds a Master of Medicine in Sleep Medicine. Sleep findings can be discussed alongside your jaw assessment, with GP or sleep physician involvement when needed.",
      "Sleep apnoea treatment may include lifestyle measures, CPAP or a mandibular advancement appliance, depending on the diagnosis and individual circumstances. An appliance that advances the jaw to help keep the airway open serves a different purpose from a grinding guard, although it may also reduce grinding in some people. [23,24,25]",
    ],
  },
];

/** "Waking with jaw pain or headaches" — mobile swipe slider, desktop 2-column side-by-side grid. */
export function Sleep() {
  return (
    <Section tone="light" id="sleep">
      <div className="container-site">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <SectionHeading tone="light" eyebrow="Sleep, Jaw Pain & Headaches" title="Waking with jaw pain" accent="or headaches?" />
          <Reveal className="copy lg:pt-6">
            <p className="type-lead text-ink">If mornings start with a sore jaw or headache, mention your sleep.</p>
            <p>
              <Rich text="Grinding, migraine, sleep apnoea and other conditions can produce morning symptoms. The pattern needs assessment, not guesswork. [20,22]" />
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-8">
          <p className="eyebrow mb-2.5 flex items-center justify-end gap-1.5 text-[11px] text-gold-deep md:hidden" aria-hidden="true">
            <span>Swipe</span>
            <ArrowRight className="size-3.5" />
          </p>
          <SwipeCards label="Sleep apnoea and sleep study" tone="light">
            {cards.map((c, i) => (
              <RevealItem
                key={c.title}
                className="group flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-paper ring-1 ring-ink/[0.06] transition-colors hover:ring-gold-deep/40"
              >
                <div className={cn("relative aspect-[16/10] overflow-hidden", c.image.fit === "contain" ? "bg-white" : "bg-paper")}>
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className={cn(
                      "transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.03]",
                      c.image.fit === "contain" ? "object-contain p-3" : "object-cover object-[50%_30%]",
                    )}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="eyebrow text-gold-deep">
                    {String(i + 1).padStart(2, "0")} <span className="text-ink/35">/ {String(cards.length).padStart(2, "0")}</span>
                    <span className="ml-3">{c.label}</span>
                  </p>
                  <h3 className="type-h4 mt-3 font-display leading-[1.15] text-ink">{c.title}</h3>
                  <div className="mt-4 h-px bg-gradient-to-r from-gold-deep/50 via-gold-deep/20 to-transparent" />
                  <div className="copy mt-4">
                    {c.body.map((p) => (
                      <p key={p}>
                        <Rich text={p} />
                      </p>
                    ))}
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
