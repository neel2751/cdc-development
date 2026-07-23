import type { Metadata } from "next";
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
        eyebrow="[ 14 ] FAQ"
        title="Asked often enough"
        subtitle="The questions that come up on almost every first call."
        crumb="FAQ"
        index="14"
      />

      <section className="bg-slate py-16 lg:py-24">
        <div className="container-cdc grid grid-cols-12 gap-y-12">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="font-mono text-[10px] tracking-[0.25em] text-content-muted">
                {faqs.length} ENTRIES
              </p>
              <p className="mt-4 font-mono text-[11px] leading-[2] tracking-[0.1em] text-content-muted">
                SERVICES
                <br />
                SECTORS
                <br />
                VALUE
                <br />
                PROCESS
                <br />
                FINANCE
                <br />
                COVERAGE
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <Accordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-line bg-slate-800 py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-heading">
              Still stuck?
              <br />
              <span className="text-hivis">Ask us directly.</span>
            </p>
          </div>
          <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
            <a
              href="/contact"
              className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
            >
              CONTACT US
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}