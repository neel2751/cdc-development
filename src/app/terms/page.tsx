import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms & Conditions — CDC Property Development",
  description: "Terms governing use of the CDC Property Development website and services.",
};

const sections = [
  { heading: "Acceptance", body: "By accessing this website you agree to be bound by these terms. If you do not agree, do not use the site." },
  { heading: "Permitted use", body: "Use the site for lawful purposes only. Do not attempt to damage, disable or impair it, or interfere with anyone else's use of it." },
  { heading: "Intellectual property", body: "All content on this site — text, graphics, logos, imagery — belongs to CDC Property Development Ltd and is protected under applicable law." },
  { heading: "Services", body: "Information about our services is general guidance only. Project-specific terms are agreed separately in writing before any engagement begins." },
  { heading: "Liability", body: "CDC Property Development Ltd accepts no liability for indirect or consequential loss arising from use of this site or reliance on its content." },
  { heading: "Governing law", body: "These terms are governed by the laws of England and Wales. Disputes fall under the exclusive jurisdiction of its courts." },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & conditions"
        subtitle="The terms that govern use of this website. Last updated June 2026."
        crumb="Terms"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc max-w-3xl">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 0.05}>
              <div className="border-b border-line py-10">
                <h2 className="text-xl font-bold text-content-ink lg:text-2xl">{section.heading}</h2>
                <p className="body-text mt-3">{section.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}