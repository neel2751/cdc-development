import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { services, getService } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return { title: "Service — CDC Property Development" };
  return { title: `${service.title} — CDC Property Development`, description: service.description };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const next = services[(index + 1) % services.length];

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} subtitle={service.tagline} crumb={service.title} />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="display-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] text-teal">
              What we deliver
            </h2>
            <p className="body-text mt-6">{service.description}</p>
            <Link
              href="/contact"
              className="mt-8 inline-block bg-teal-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-teal"
            >
              Enquire now
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-mist p-8 lg:p-10">
              <h3 className="text-lg font-bold text-content-ink">Included</h3>
              <ul className="mt-6 space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-teal-600 text-white">
                      <FiCheck size={14} />
                    </span>
                    <span className="text-content-body">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="container-cdc flex items-center justify-between py-12">
          <span className="text-sm font-medium uppercase tracking-eyebrow text-content-muted">
            Next service
          </span>
          <Link
            href={`/services/${next.slug}`}
            className="group inline-flex items-center gap-3 text-2xl font-bold text-content-ink transition-colors hover:text-teal-600 lg:text-3xl"
          >
            {next.title}
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}