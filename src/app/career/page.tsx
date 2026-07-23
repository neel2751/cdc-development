import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { jobs } from "@/data/jobs";

export const metadata: Metadata = {
  title: "Career — CDC Property Development",
  description: "Open roles at CDC Property Development across construction, design and finance.",
};

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 10 ] Careers"
        title="Open positions"
        subtitle="Small team, real ownership. If you want your name on the scheme, this is the place."
        crumb="Career"
        index="10"
      />

      <section className="bg-slate">
        <div className="container-cdc">
          <div className="hidden grid-cols-12 gap-4 border-b border-slate-line py-4 font-mono text-[10px] tracking-[0.2em] text-content-muted lg:grid">
            <span className="col-span-1">REF</span>
            <span className="col-span-5">POSITION</span>
            <span className="col-span-2">DEPARTMENT</span>
            <span className="col-span-2">LOCATION</span>
            <span className="col-span-2 text-right">TYPE</span>
          </div>

          {jobs.map((job, i) => (
            <Reveal key={job.slug} delay={i * 0.07}>
              <Link
                href={`/career/${job.slug}`}
                className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-b border-slate-line py-9 transition-colors hover:bg-slate-800 lg:py-11"
              >
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors group-hover:text-hivis lg:col-span-1">
                  /{String(i + 1).padStart(2, "0")}
                </span>

                <div className="col-span-10 lg:col-span-5">
                  <h2 className="text-2xl font-semibold tracking-[-0.01em] text-content-heading transition-transform duration-300 group-hover:translate-x-2 lg:text-[1.85rem]">
                    {job.title}
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-[1.75] text-content-body lg:hidden">
                    {job.summary}
                  </p>
                </div>

                <span className="col-span-6 font-mono text-[11px] tracking-[0.12em] text-hivis lg:col-span-2">
                  {job.department.toUpperCase()}
                </span>

                <span className="col-span-6 font-mono text-[11px] tracking-[0.12em] text-content-muted lg:col-span-2">
                  {job.location.toUpperCase()}
                </span>

                <span className="col-span-12 font-mono text-[11px] tracking-[0.12em] text-content-muted lg:col-span-2 lg:text-right">
                  {job.type.toUpperCase()} →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-slate py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-heading">
              Nothing fits?
              <br />
              <span className="text-hivis">Write anyway.</span>
            </p>
          </div>
          <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
            <a
              href="mailto:info@cdc.construction"
              className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
            >
              SEND A SPECULATIVE CV
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}