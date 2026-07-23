import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import { jobs, getJob } from "@/data/jobs";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const job = getJob(params.slug);
  if (!job) return { title: "Career — CDC Property Development" };
  return {
    title: `${job.title} — CDC Property Development`,
    description: job.summary,
  };
}

export default function JobDetailPage({ params }: { params: { slug: string } }) {
  const job = getJob(params.slug);
  if (!job) notFound();

  const index = jobs.findIndex((j) => j.slug === job.slug);

  return (
    <>
      <PageHero
        eyebrow={job.department}
        title={job.title}
        subtitle={job.summary}
        crumb={job.title}
        index={String(index + 1).padStart(2, "0")}
      />

      <section className="bg-slate">
        <div className="container-cdc grid grid-cols-12 gap-x-4 border-b border-slate-line py-8">
          {[
            { k: "DEPARTMENT", v: job.department },
            { k: "LOCATION", v: job.location },
            { k: "CONTRACT", v: job.type },
          ].map((row) => (
            <div key={row.k} className="col-span-12 py-2 sm:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-content-muted">{row.k}</p>
              <p className="mt-2 text-lg text-content-heading">{row.v}</p>
            </div>
          ))}
        </div>

        <div className="container-cdc grid grid-cols-12 gap-y-16 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-5">
            <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
              RESPONSIBILITIES
            </p>
            {job.responsibilities.map((item, i) => (
              <Reveal key={item} delay={i * 0.06}>
                <div className="flex items-baseline gap-5 border-b border-slate-line py-6">
                  <span className="font-mono text-[11px] tracking-[0.15em] text-hivis">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-snug text-content-heading">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
              REQUIREMENTS
            </p>
            {job.requirements.map((item, i) => (
              <Reveal key={item} delay={i * 0.06}>
                <div className="flex items-baseline gap-5 border-b border-slate-line py-6">
                  <span className="font-mono text-[11px] tracking-[0.15em] text-content-muted">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-snug text-content-heading">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-line bg-slate-800 py-20 lg:py-28">
        <div className="container-cdc grid grid-cols-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-content-heading">
                Apply for
                <br />
                <span className="text-hivis">this role.</span>
              </h2>
              <p className="mt-5 font-mono text-[11px] leading-[2] tracking-[0.1em] text-content-muted">
                REF /{String(index + 1).padStart(2, "0")}
                <br />
                {job.title.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ContactForm submitLabel="Submit Application" />
          </div>
        </div>
      </section>
    </>
  );
}