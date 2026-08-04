import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ — CDC Property Development",
  description: "Common questions about CDC Property Development's services and process.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="The questions that come up on almost every first call."
        crumb="FAQ"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc max-w-3xl">
          <Reveal>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-cdc flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="display-serif text-2xl text-teal lg:text-3xl">Still have questions?</h2>
          <Link
            href="/contact"
            className="inline-block bg-teal-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-teal"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}