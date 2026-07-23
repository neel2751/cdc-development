import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Work — CDC Property Development",
  description: "Completed and current CDC developments across the United Kingdom.",
};

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
const heights = ["h-[340px] lg:h-[520px]", "h-[340px] lg:h-[520px]", "h-[300px] lg:h-[440px]", "h-[300px] lg:h-[440px]"];
const tones = ["bg-slate-700", "bg-hivis", "bg-slate-600", "bg-safety"];

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 09 ] Portfolio"
        title="What we've put in the ground"
        subtitle="Residential, commercial and mixed-use schemes delivered across the UK."
        crumb="Our Work"
        index="09"
      />

      <section className="bg-slate py-16 lg:py-24">
        <div className="container-cdc">
          <div className="flex items-baseline justify-between border-b border-slate-line pb-4">
            <span className="font-mono text-[10px] tracking-[0.25em] text-content-muted">
              {projects.length} SCHEMES
            </span>
            <span className="font-mono text-[10px] tracking-[0.25em] text-content-muted">
              2023 — 2025
            </span>
          </div>

          <div className="mt-4 grid grid-cols-12 gap-3">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 0.1}>
                <Link
                  href={`/our-work/${project.slug}`}
                  className={`group block ${spans[i % spans.length]}`}
                >
                  <div
                    className={`relative overflow-hidden border border-slate-line ${heights[i % heights.length]} ${tones[i % tones.length]}`}
                  >
                    <span
                      className={`absolute left-5 top-5 font-mono text-[10px] tracking-[0.15em] ${
                        i % 4 === 1 || i % 4 === 3
                          ? "text-content-on-hivis/60"
                          : "text-content-heading/60"
                      }`}
                    >
                      FIG. {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="absolute bottom-5 left-5 bg-slate px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-content-heading">
                      {project.category.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-12 items-baseline gap-3 border-b border-slate-line pb-6">
                    <h2 className="col-span-9 text-2xl font-extrabold tracking-[-0.02em] text-content-heading transition-colors group-hover:text-hivis lg:text-3xl">
                      {project.title}
                    </h2>
                    <span className="col-span-3 text-right font-mono text-[10px] tracking-[0.15em] text-content-muted">
                      {project.year}
                    </span>
                    <p className="col-span-12 mt-1 text-sm leading-[1.75] text-content-body">
                      {project.summary}
                    </p>
                    <span className="col-span-12 font-mono text-[10px] tracking-[0.15em] text-content-muted">
                      {project.location.toUpperCase()}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}