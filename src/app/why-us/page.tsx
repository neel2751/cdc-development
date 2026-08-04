import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { maximise } from "@/data/content";

export const metadata: Metadata = {
  title: "Why Us — CDC Property Development",
  description:
    "Why CDC prioritises social impact alongside return, and how we maximise the value of a property.",
};

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why us"
        title="Return is the floor, not the ceiling"
        subtitle="We transcend mere profitability, contributing to community well-being through housing, workspaces and educational facilities."
        crumb="Why Us"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc">
          <Reveal>
            <p className="eyebrow">{maximise.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-content-ink">
              {maximise.title}
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {maximise.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.1}>
                <div className="border-t border-line pt-6">
                  <span className="font-serif text-2xl font-semibold text-teal-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-content-ink">{item.title}</h3>
                  <p className="body-text mt-2 text-sm">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-teal py-24 lg:py-28">
        <div className="container-cdc grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="display-serif text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] text-white">
              Unlock what&rsquo;s already there.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:justify-self-end">
            <Link
              href="/contact"
              className="inline-block bg-hivis px-8 py-4 text-sm font-semibold text-teal transition-colors hover:bg-hivis-soft"
            >
              Start a conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}