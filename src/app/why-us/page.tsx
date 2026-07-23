import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { maximise, whyUs } from "@/data/content";

export const metadata: Metadata = {
  title: "Why Us — CDC Property Development",
  description:
    "Why CDC Property Development prioritises social impact alongside return, and how we maximise the value of a property.",
};

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 03 ] Why Us"
        title="Return is the floor, not the ceiling"
        subtitle={whyUs.body}
        crumb="Why Us"
        index="03"
      />

      <section className="bg-hivis py-24 lg:py-36">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <span className="font-mono text-[11px] tracking-[0.25em] text-content-on-hivis/60">
              THE POSITION
            </span>
            <h2 className="mt-6 max-w-3xl text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-on-hivis">
              {whyUs.title}
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:col-start-10 lg:pt-16">
            <p className="border-t-2 border-content-on-hivis pt-6 font-mono text-[11px] leading-[2] tracking-[0.1em] text-content-on-hivis/70">
              HOUSING
              <br />
              WORKSPACES
              <br />
              EDUCATIONAL FACILITIES
              <br />
              PUBLIC REALM
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate py-24 lg:py-36">
        <div className="container-cdc">
          <div className="grid grid-cols-12 gap-y-6 border-b border-slate-line pb-14">
            <div className="col-span-12 lg:col-span-3">
              <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
                VALUE UPLIFT
              </span>
            </div>
            <div className="col-span-12 lg:col-span-9">
              <h2 className="max-w-3xl text-[clamp(1.85rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.02em] text-content-heading">
                {maximise.title}
              </h2>
            </div>
          </div>

          {maximise.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.06}>
              <div className="grid grid-cols-12 items-baseline gap-4 border-b border-slate-line py-9">
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-content-muted lg:col-span-1">
                  /0{i + 1}
                </span>
                <h3 className="col-span-10 text-2xl font-semibold tracking-[-0.01em] text-content-heading lg:col-span-4 lg:text-[1.85rem]">
                  {item.title}
                </h3>
                <p className="col-span-12 text-sm leading-[1.8] text-content-body lg:col-span-6 lg:col-start-7">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-line bg-slate-800 py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <p className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-heading">
              Unlock what&rsquo;s
              <br />
              <span className="text-hivis">already there.</span>
            </p>
          </div>
          <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
            <a
              href="/contact"
              className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
            >
              START A CONVERSATION
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}