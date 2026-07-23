import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About — CDC Property Development",
  description:
    "CDC Property Development Ltd — who we are, how we work, and why social impact sits alongside commercial return.",
};

const principles = [
  {
    title: "Value first",
    body: "Every acquisition is underwritten on measurable uplift, not sentiment. If the numbers don't work, we walk.",
  },
  {
    title: "Built to last",
    body: "We specify for a thirty-year horizon. Cheap finishes cost more over the life of a building than they save on day one.",
  },
  {
    title: "Community weighted",
    body: "Housing, workspace and educational facilities are treated as core deliverables, not planning concessions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 02 ] About"
        title="Fifteen years on site"
        subtitle="CDC Property Development Ltd shapes how communities live, work and gather across the United Kingdom."
        crumb="About"
        index="02"
      />

      <section className="bg-slate py-24 lg:py-36">
        <div className="container-cdc grid grid-cols-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-content-heading">
              We buy land.
              <br />
              We finish buildings.
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="border-t border-slate-line pt-6 text-base leading-[1.85] text-content-body">
                CDC focuses on adding substantial value to land and property under development. We
                operate across the full cycle — sourcing, structuring, financing, planning, design,
                construction and sale — which means no handoffs, no gaps, and one accountable party
                from first site visit to final handover.
              </p>
              <p className="mt-6 text-base leading-[1.85] text-content-body">
                Profitability matters. So does what a building does to the street it sits on. We
                treat both as conditions of the job rather than competing priorities.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-line bg-slate-800 py-24 lg:py-32">
        <div className="container-cdc">
          <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
            OPERATING PRINCIPLES
          </p>

          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="grid grid-cols-12 items-baseline gap-4 border-b border-slate-line py-10">
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-hivis lg:col-span-1">
                  /0{i + 1}
                </span>
                <h3 className="col-span-10 text-2xl font-semibold tracking-[-0.01em] text-content-heading lg:col-span-4 lg:text-[1.9rem]">
                  {p.title}
                </h3>
                <p className="col-span-12 text-sm leading-[1.8] text-content-body lg:col-span-6 lg:col-start-7">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-slate py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-heading">
              Got a site?
              <br />
              <span className="text-hivis">Let&rsquo;s look at it.</span>
            </p>
          </div>
          <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
            <a
              href="/contact"
              className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
            >
              GET IN TOUCH
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}