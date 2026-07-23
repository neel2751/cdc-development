import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms & Conditions — CDC Property Development",
  description: "Terms governing use of the CDC Property Development website and services.",
};

const sections = [
  {
    heading: "Acceptance",
    body: "By accessing this website you agree to be bound by these terms. If you do not agree, do not use the site.",
  },
  {
    heading: "Permitted use",
    body: "Use the site for lawful purposes only. Do not attempt to damage, disable or impair it, or interfere with anyone else's use of it.",
  },
  {
    heading: "Intellectual property",
    body: "All content on this site — text, graphics, logos, imagery — belongs to CDC Property Development Ltd and is protected under applicable law.",
  },
  {
    heading: "Services",
    body: "Information about our services is general guidance only. Project-specific terms are agreed separately in writing before any engagement begins.",
  },
  {
    heading: "Liability",
    body: "CDC Property Development Ltd accepts no liability for indirect or consequential loss arising from use of this site or reliance on its content.",
  },
  {
    heading: "Governing law",
    body: "These terms are governed by the laws of England and Wales. Disputes fall under the exclusive jurisdiction of its courts.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 13 ] Legal"
        title="Terms & conditions"
        subtitle="The terms that govern use of this website. Last updated June 2026."
        crumb="Terms"
        index="13"
      />

      <section className="bg-slate">
        <div className="container-cdc">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 0.05}>
              <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-4 border-b border-slate-line py-12">
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-hivis lg:col-span-1">
                  /{String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="col-span-10 text-xl font-semibold tracking-[-0.01em] text-content-heading lg:col-span-4 lg:text-2xl">
                  {section.heading}
                </h2>
                <p className="col-span-12 text-sm leading-[1.85] text-content-body lg:col-span-6 lg:col-start-7">
                  {section.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bg-slate pb-24" />
    </>
  );
}