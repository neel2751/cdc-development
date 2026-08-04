import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { workingWithUs } from "@/data/content";

export const metadata: Metadata = {
  title: "Work With Us — CDC Property Development",
  description:
    "The full CDC delivery offer — sourcing, structuring, planning, design, procurement, construction and marketing.",
};

type Item = { title: string; body: string; tag: string };

function Row({ item, n }: { item: Item; n: string }) {
  return (
    <div className="group grid grid-cols-1 gap-2 border-b border-line py-8 lg:grid-cols-[auto_1fr_1.4fr] lg:items-baseline lg:gap-8">
      <span className="font-serif text-2xl font-semibold text-teal-400">{n}</span>
      <h3 className="text-xl font-bold text-content-ink transition-colors group-hover:text-teal-600 lg:text-2xl">
        {item.title}
        {item.tag && (
          <span className="ml-3 inline-block bg-hivis px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-teal">
            {item.tag}
          </span>
        )}
      </h3>
      <p className="body-text text-sm">{item.body}</p>
    </div>
  );
}

export default function WorkWithUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Work with us"
        title="Every stage, one team"
        subtitle="No handoffs between consultants. We run the whole programme, from first site visit to final unit sold."
        crumb="Work With Us"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc">
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-content-muted">
            Advanced
          </p>
          <div className="mt-6">
            {workingWithUs.advanced.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <Row item={item} n={String(i + 1).padStart(2, "0")} />
              </Reveal>
            ))}
          </div>

          <p className="mt-16 text-sm font-semibold uppercase tracking-eyebrow text-content-muted">
            Base
          </p>
          <div className="mt-6">
            {workingWithUs.base.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <Row item={item} n={String(i + 4).padStart(2, "0")} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-cdc flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="display-serif text-2xl text-teal lg:text-3xl">
              {workingWithUs.help.title}
            </h2>
            <p className="body-text mt-2">
              {workingWithUs.help.body}{" "}
              <a href={`mailto:${workingWithUs.help.email}`} className="text-teal-600 underline">
                {workingWithUs.help.email}
              </a>
            </p>
          </div>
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