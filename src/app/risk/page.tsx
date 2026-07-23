import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import { riskFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Risk — CDC Property Development",
  description:
    "How CDC Property Development identifies, prices and mitigates risk across the development cycle.",
};

const controls = [
  {
    code: "R-01",
    title: "Market exposure",
    body: "Continuous monitoring of sectors and submarkets. Schemes are stress-tested against downside pricing before acquisition.",
  },
  {
    code: "R-02",
    title: "Funding continuity",
    body: "Long-standing lender relationships keep facilities available through tighter cycles, not just favourable ones.",
  },
  {
    code: "R-03",
    title: "Programme slippage",
    body: "Phase durations are fixed at contract. On-site supervision catches drift in weeks, not quarters.",
  },
  {
    code: "R-04",
    title: "Build quality",
    body: "Material sourcing and workmanship are inspected against specification at every stage gate.",
  },
];

export default function RiskPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 05 ] Risk"
        title="Priced, not avoided"
        subtitle="Development carries risk by definition. The work is identifying it early, pricing it honestly, and controlling what can be controlled."
        crumb="Risk"
        index="05"
      />

      <section className="bg-slate py-24 lg:py-32">
        <div className="container-cdc">
          <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
            CONTROL REGISTER
          </p>

          {controls.map((c, i) => (
            <Reveal key={c.code} delay={i * 0.07}>
              <div className="group grid grid-cols-12 items-baseline gap-4 border-b border-slate-line py-10 transition-colors hover:bg-slate-800">
                <span className="col-span-3 font-mono text-[11px] tracking-[0.15em] text-hivis lg:col-span-1">
                  {c.code}
                </span>
                <h3 className="col-span-9 text-2xl font-semibold tracking-[-0.01em] text-content-heading lg:col-span-4 lg:text-[1.85rem]">
                  {c.title}
                </h3>
                <p className="col-span-12 text-sm leading-[1.8] text-content-body lg:col-span-6 lg:col-start-7">
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-line bg-slate-800 py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
                COMMON QUESTIONS
              </span>
              <h2 className="mt-5 text-[clamp(1.85rem,3.5vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.02em] text-content-heading">
                Risk, answered
              </h2>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <Accordion items={riskFaqs} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}