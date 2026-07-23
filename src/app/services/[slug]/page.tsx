import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { services, getService } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return { title: "Service — CDC Property Development" };
  return {
    title: `${service.title} — CDC Property Development`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const next = services[(index + 1) % services.length];

  return (
    <>
      <PageHero
        eyebrow={service.tagline}
        title={service.title}
        crumb={service.title}
        index={String(index + 1).padStart(2, "0")}
      />

      <section className="bg-slate py-20 lg:py-28">
        <div className="container-cdc grid grid-cols-12 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <p className="text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.6] tracking-[-0.01em] text-content-heading">
                {service.description}
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
              SCOPE
            </p>

            {service.features.map((feature, i) => (
              <Reveal key={feature} delay={i * 0.07}>
                <div className="flex items-baseline gap-5 border-b border-slate-line py-6">
                  <span className="font-mono text-[11px] tracking-[0.15em] text-hivis">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-snug text-content-heading">{feature}</span>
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
              ENQUIRE ABOUT {service.title.toUpperCase()}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:text-right">
            <span className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
              NEXT SERVICE
            </span>
            <Link
              href={`/services/${next.slug}`}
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