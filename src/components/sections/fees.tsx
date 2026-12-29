import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Rich } from "@/components/rich";
import { SwipeCards } from "@/components/swipe-cards";
import { costs, fees, insuranceNote } from "@/content/tmj";

const tables = [
  { title: "Assessment fees", rows: fees.assessment },
  { title: "Investigations and treatment", rows: fees.investigations },
];

const [knowCosts, rebates] = costs;

const NOTE =
  "rounded-lg border-l-2 border-gold bg-[linear-gradient(90deg,rgba(220,192,114,0.13),rgba(220,192,114,0.03))] type-note px-4 py-3.5 text-cream/85 sm:px-5";

/** "Treatment costs, Medicare and Health Insurance" */
export function Fees() {
  return (
    <Section tone="dark" id="fees">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-0">
          <SectionHeading eyebrow="Fees" title="Treatment costs, Medicare" accent="and health insurance" className="lg:pr-8" />
          <Reveal className="lg:border-l lg:border-cream/15 lg:pl-8">
            <h3 className="type-h4 mb-2.5 font-display leading-[1.25] text-cream">{knowCosts.title}</h3>
            <div className="grid gap-x-6 gap-y-2.5 type-note text-cream/75 sm:grid-cols-2">
              {knowCosts.body.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Fee tables — swipeable slides on phones */}
        <RevealGroup className="mt-6 lg:mt-8">
          <SwipeCards label="Fee tables">
            {tables.map((t) => (
              <RevealItem
                key={t.title}
                className="w-full shrink-0 snap-start rounded-2xl bg-[linear-gradient(160deg,#252527_0%,#1c1c1e_55%)] p-5 ring-1 ring-cream/10 sm:p-6"
              >
                <h3 className="display type-h4 text-cream">{t.title}</h3>
                <div className="mt-3 h-px bg-gradient-to-r from-gold/60 via-gold/25 to-transparent" />
                <table className="mt-1 w-full text-left">
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Item</th>
                      <th scope="col">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream/10">
                    {t.rows.map(([item, details]) => (
                      <tr key={item} className="align-baseline">
                        <th scope="row" className="eyebrow w-[33%] py-2.5 pr-4 text-[11px] text-gold">
                          {item}
                        </th>
                        <td className="type-note py-2.5 text-cream/85">{details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </RevealItem>
            ))}
          </SwipeCards>
        </RevealGroup>

        {/* Rebates, payment options and referrals + Bring list side by side */}
        <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_0.6fr] lg:items-stretch">
          <Reveal className={NOTE}>
            <h3 className="type-body font-sans font-bold text-cream">{rebates.title}</h3>
            <div className="mt-1.5 space-y-1.5">
              {rebates.body.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
              <p>{insuranceNote}</p>
            </div>
          </Reveal>

          <Reveal className={NOTE}>
            <strong className="font-bold text-cream">Bring your medication list,</strong> relevant dental and medical reports, previous scans, Medicare card and
            any referral letter. A short record of jaw symptoms and headache days can also help.
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
