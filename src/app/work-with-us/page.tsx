import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { workingWithUs } from "@/data/content";

export const metadata: Metadata = {
  title: "Work With Us — CDC Property Development",
  description:
    "The full CDC delivery stack — sourcing, structuring, planning, design, procurement, construction and marketing.",
};

type Item = { title: string; body: string; tag: string };

function Row({ item, n }: { item: Item; n: string }) {
  return (
    <div className="group grid grid-cols-12 items-baseline gap-4 border-b border-slate-line py-9 transition-colors hover:bg-slate-800">
      <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors group-hover:text-hivis lg:col-span-1">
        /{n}
      </span>

      <h3 className="col-span-10 text-2xl font-semibold tracking-[-0.01em] text-content-heading transition-transform duration-300 group-hover:translate-x-2 lg:col-span-4 lg:text-[1.85rem]">
        {item.title}
        {item.tag && (
          <sup className="ml-2 align-super font-mono text-[9px] tracking-[0.15em] text-hivis">
            {item.tag.toUpperCase()}
          </sup>
        )}
      </h3>

      <p className="col-span-12 text-sm leading-[1.8] text-content-body lg:col-span-6 lg:col-start-7">
        {item.body}
      </p>
    </div>
  );
}

export default function WorkWithUsPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 04 ] Working With Us"
        title="Every stage, one team"
        subtitle="No handoffs between consultants. We run the whole programme, from first site visit to final unit sold."
        crumb="Work With Us"
        index="04"
      />

      <section className="bg-slate py-24 lg:py-32">
        <div className="container-cdc">
          <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
            ADVANCED
          </p>
          {workingWithUs.advanced.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <Row item={item} n={String(i + 1).padStart(2, "0")} />
            </Reveal>
          ))}

          <p className="mt-20 border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
            BASE
          </p>
          {workingWithUs.base.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <Row item={item} n={String(i + 4).padStart(2, "0")} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-line bg-slate-800 py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-heading">
              {workingWithUs.help.title}
            </h2>
          </div>

          <div className="col-span-12 self-end border-l-2 border-hivis pl-6 lg:col-span-5 lg:col-start-8">
            <p className="text-sm leading-[1.85] text-content-body">
              {workingWithUs.help.body}{" "}
              <a
                href={`mailto:${workingWithUs.help.email}`}
                className="text-hivis underline underline-offset-4"
              >
                {workingWithUs.help.email}
              </a>
              .
            </p>

            <a
              href="/contact"
              className="group mt-8 inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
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