import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import { FiCheck, FiMapPin, FiBriefcase, FiClock } from "react-icons/fi";
import { jobs, getJob } from "@/data/jobs";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const job = getJob(params.slug);
  if (!job) return { title: "Career — CDC Property Development" };
  return { title: `${job.title} — CDC Property Development`, description: job.summary };
}

export default function JobDetailPage({ params }: { params: { slug: string } }) {
  const job = getJob(params.slug);
  if (!job) notFound();

  return (
    <>
      <PageHero eyebrow={job.department} title={job.title} subtitle={job.summary} crumb={job.title} />

      <section className="bg-paper">
        <div className="container-cdc grid grid-cols-1 gap-4 border-b border-line py-8 sm:grid-cols-3">
          {[
            { Icon: FiBriefcase, k: "Department", v: job.department },
            { Icon: FiMapPin, k: "Location", v: job.location },
            { Icon: FiClock, k: "Contract", v: job.type },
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

        <div className="container-cdc grid grid-cols-1 gap-12 py-20 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold text-content-ink">Responsibilities</h2>
            <ul className="mt-6 space-y-4">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-teal-600 text-white">
                    <FiCheck size={14} />
                  </span>
                  <span className="text-content-body">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-2xl font-bold text-content-ink">Requirements</h2>
            <ul className="mt-6 space-y-4">
              {job.requirements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-mist text-teal-600">
                    <FiCheck size={14} />
                  </span>
                  <span className="text-content-body">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-cdc">
          <h2 className="display-serif text-2xl text-teal lg:text-3xl">Apply for this role</h2>
          <div className="mt-8 max-w-3xl">
            <ContactForm submitLabel="Submit Application" />
          </div>
        </div>
      </section>
    </>
  );
}