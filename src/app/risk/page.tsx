import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import { riskFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Risk — CDC Property Development",
  description: "How CDC identifies, prices and mitigates risk across the development cycle.",
};

const controls = [
  { title: "Market exposure", body: "Continuous monitoring of sectors and submarkets. Schemes are stress-tested against downside pricing before acquisition." },
  { title: "Funding continuity", body: "Long-standing lender relationships keep facilities available through tighter cycles, not just favourable ones." },
  { title: "Programme slippage", body: "Phase durations are fixed at contract. On-site supervision catches drift in weeks, not quarters." },
  { title: "Build quality", body: "Material sourcing and workmanship are inspected against specification at every stage gate." },
];

export default function RiskPage() {
  return (
    <>
      <PageHero
        eyebrow="Risk management"
        title="Priced, not avoided"
        subtitle="Development carries risk by definition. The work is identifying it early, pricing it honestly, and controlling what can be controlled."
        crumb="Risk"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-6 md:grid-cols-2">
          {controls.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.1}>
              <div className="h-full border-t-2 border-teal-600 bg-mist p-8">
                <span className="font-serif text-2xl font-semibold text-teal-400">
                  R{String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-bold text-content-ink">{c.title}</h3>
                <p className="body-text mt-3 text-sm">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="display-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] text-teal">
              Risk, answered
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={riskFaqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}