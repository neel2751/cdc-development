import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — CDC Property Development",
  description:
    "CDC Property Development Ltd — a UK developer adding value to land and property, with social impact built into every decision.",
};

const principles = [
  {
    title: "Value first",
    body: "Every acquisition is underwritten on measurable uplift. If the numbers don't work, we walk.",
  },
  {
    title: "Built to last",
    body: "We specify for a thirty-year horizon. Cheap finishes cost more over a building's life than they save on day one.",
  },
  {
    title: "Community weighted",
    body: "Housing, workspace and public realm are treated as core deliverables, not planning concessions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Reimagining places for people to thrive"
        subtitle="CDC Property Development Ltd shapes how communities live, work and gather across the United Kingdom."
        crumb="About"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="display-serif text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.15] text-teal">
              We buy land. We finish buildings.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5">
              <p className="body-text">
                CDC focuses on adding substantial value to land and property under development. We
                operate across the full cycle — sourcing, structuring, financing, planning, design,
                construction and sale — so there are no handoffs and one accountable party from
                first site visit to final handover.
              </p>
              <p className="body-text">
                Profitability matters. So does what a building does to the street it sits on. We
                treat both as conditions of the job, not competing priorities.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-teal-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-teal"
              >
                Work with us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-32">
        <div className="container-cdc">
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-extrabold tracking-[-0.02em] text-content-ink">
            Operating principles
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="h-full border-t-2 border-teal-600 bg-paper p-8">
                  <h3 className="text-xl font-bold text-content-ink">{p.title}</h3>
                  <p className="body-text mt-3 text-sm">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}