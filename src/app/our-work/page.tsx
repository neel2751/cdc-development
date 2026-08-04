import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { FiArrowRight } from "react-icons/fi";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Work — CDC Property Development",
  description: "Completed and current CDC developments across the United Kingdom.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Explore our work"
        subtitle="Discover the spaces we've crafted — from modern residences to mixed-use developments across the UK."
        crumb="Our Work"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.1}>
              <Link href={`/our-work/${project.slug}`} className="group block">
                <div className="relative h-72 overflow-hidden lg:h-80">
                  <div className="h-full w-full bg-gradient-to-br from-teal via-teal-600 to-statcard transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 bg-teal px-3 py-1 text-xs font-semibold text-white">
                    {project.category}
                  </span>
                </div>
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-content-ink transition-colors group-hover:text-teal-600">
                      {project.title}
                    </h2>
                    <FiArrowRight className="text-teal-600 transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="body-text mt-3 text-sm">{project.summary}</p>
                  <p className="mt-3 text-sm text-content-muted">
                    {project.location} · {project.year}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}