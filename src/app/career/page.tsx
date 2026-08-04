import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { FiArrowRight, FiMapPin, FiBriefcase } from "react-icons/fi";
import { jobs } from "@/data/jobs";

export const metadata: Metadata = {
  title: "Career — CDC Property Development",
  description: "Open roles at CDC Property Development across construction, design and finance.",
};

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers with us"
        title="Build your career with us"
        subtitle="Small team, real ownership. If you want your name on the scheme, this is the place."
        crumb="Career"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc flex flex-col gap-4">
          {jobs.map((job, i) => (
            <Reveal key={job.slug} delay={i * 0.08}>
              <Link
                href={`/career/${job.slug}`}
                className="group flex flex-col gap-4 border border-line bg-paper p-7 transition-all duration-300 hover:border-teal-600 hover:shadow-card sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2 className="text-xl font-bold text-content-ink group-hover:text-teal-600">
                    {job.title}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-5 text-sm text-content-body">
                    <span className="flex items-center gap-2">
                      <FiBriefcase size={15} className="text-teal-600" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-2">
                      <FiMapPin size={15} className="text-teal-600" />
                      {job.location}
                    </span>
                    <span className="bg-mist px-3 py-0.5 text-xs font-semibold text-teal-600">
                      {job.type}
                    </span>
                  </div>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-mist text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <FiArrowRight size={20} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}