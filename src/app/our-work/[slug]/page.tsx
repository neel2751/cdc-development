import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project — CDC Property Development" };
  return {
    title: `${project.title} — CDC Property Development`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        crumb={project.title}
        index={String(index + 1).padStart(2, "0")}
      />

      <section className="bg-slate">
        <div className="container-cdc pt-10">
          <div className="relative h-[45vh] w-full border border-slate-line bg-slate-700 lg:h-[70vh]">
            <span className="absolute bottom-5 left-5 bg-slate px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-content-heading">
              FIG. {String(index + 1).padStart(2, "0")} — {project.title.toUpperCase()}
            </span>
            <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.15em] text-content-heading/50">
              SCALE 1:200
            </span>
          </div>
        </div>

        <div className="container-cdc grid grid-cols-12 gap-x-4 border-b border-slate-line py-8 lg:py-10">
          {[
            { k: "LOCATION", v: project.location },
            { k: "YEAR", v: project.year },
            { k: "SECTOR", v: project.category },
          ].map((row) => (
            <div key={row.k} className="col-span-12 py-2 sm:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-content-muted">{row.k}</p>
              <p className="mt-2 text-lg text-content-heading">{row.v}</p>
            </div>
          ))}
        </div>

        <div className="container-cdc grid grid-cols-12 gap-y-14 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <p className="text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.6] tracking-[-0.01em] text-content-heading">
                {project.description}
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
              AT A GLANCE
            </p>

            {project.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="flex items-baseline justify-between border-b border-slate-line py-7">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
                    {stat.label.toUpperCase()}
                  </span>
                  <span className="text-3xl font-extrabold tracking-[-0.03em] text-hivis lg:text-4xl">
                    {stat.value}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-line bg-slate-800">
        <div className="container-cdc grid grid-cols-12 gap-y-8 py-16 lg:py-20">
          <div className="col-span-12 lg:col-span-6">
            <a
              href="/contact"
              className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
            >
              START A SIMILAR SCHEME
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:text-right">
            <span className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
              NEXT PROJECT
            </span>
            <Link
              href={`/our-work/${next.slug}`}
              className="group mt-3 block text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold leading-none tracking-[-0.03em] text-content-heading transition-colors hover:text-hivis"
            >
              {next.title}
              <span className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}