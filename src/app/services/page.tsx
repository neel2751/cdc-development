import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { FiArrowRight } from "react-icons/fi";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — CDC Property Development",
  description:
    "Financing, structuring, planning, design and construction — the full CDC development offer.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Our services"
        subtitle="Each stage is run in-house — nothing gets lost in the handover, because there isn't one."
        crumb="Services"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 2) * 0.1}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col border border-line bg-paper p-8 transition-all duration-300 hover:border-teal-600 hover:shadow-card"
              >
                <div className="flex items-start justify-between">
                  <h2 className="text-2xl font-bold text-content-ink group-hover:text-teal-600">
                    {service.title}
                  </h2>
                  <span className="flex h-11 w-11 items-center justify-center bg-mist text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <FiArrowRight size={18} />
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-teal-600">{service.tagline}</p>
                <p className="body-text mt-4 flex-1 text-sm">{service.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}