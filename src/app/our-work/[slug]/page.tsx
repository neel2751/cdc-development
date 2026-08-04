import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { FiMapPin, FiCalendar, FiTag, FiArrowRight } from "react-icons/fi";
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project — CDC Property Development" };
  return { title: `${project.title} — CDC Property Development`, description: project.summary };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHero eyebrow={project.category} title={project.title} subtitle={project.summary} crumb={project.title} />

      <section className="bg-paper">
        <div className="container-cdc pt-16">
          <div className="relative h-[45vh] overflow-hidden lg:h-[65vh]">
            <div className="h-full w-full bg-gradient-to-br from-teal via-teal-600 to-statcard" />
          </div>
        </div>

        <div className="container-cdc grid grid-cols-1 gap-4 border-b border-line py-10 sm:grid-cols-3">
          {[
            { Icon: FiMapPin, k: "Location", v: project.location },
            { Icon: FiCalendar, k: "Year", v: project.year },
            { Icon: FiTag, k: "Sector", v: project.category },
          ].map((row) => (
            <div key={row.k} className="flex items-center gap-3">
              <row.Icon className="text-teal-600" size={20} />
              <div>
                <p className="text-xs uppercase tracking-eyebrow text-content-muted">{row.k}</p>
                <p className="text-content-ink">{row.v}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="container-cdc grid grid-cols-1 gap-12 py-20 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <h2 className="display-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] text-teal">
              About this project
            </h2>
            <p className="body-text mt-6">{project.description}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-mist p-8">
              <h3 className="text-lg font-bold text-content-ink">At a glance</h3>
              <div className="mt-6 space-y-6">
                {project.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-extrabold text-teal-600">{stat.value}</p>
                    <p className="mt-1 text-sm text-content-body">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-line">
          <div className="container-cdc flex items-center justify-between py-12">
            <span className="text-sm font-medium uppercase tracking-eyebrow text-content-muted">
              Next project
            </span>
            <Link
              href={`/our-work/${next.slug}`}
              className="group inline-flex items-center gap-3 text-2xl font-bold text-content-ink transition-colors hover:text-teal-600 lg:text-3xl"
            >
              {next.title}
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}