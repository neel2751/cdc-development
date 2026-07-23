import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — CDC Property Development",
  description:
    "Financing, structuring, planning, design and construction — the full CDC development stack.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 08 ] Services"
        title="Five disciplines, one programme"
        subtitle="Each stage is run in-house. Nothing gets lost in the handover, because there isn't one."
        crumb="Services"
        index="08"
      />

      <section className="bg-slate">
        <div className="container-cdc">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-4 border-b border-slate-line py-12 transition-colors hover:bg-slate-800 lg:py-16"
              >
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors group-hover:text-hivis lg:col-span-1">
                  /{String(i + 1).padStart(2, "0")}
                </span>

                <div className="col-span-10 lg:col-span-5">
                  <h2 className="text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1] tracking-[-0.03em] text-content-heading transition-transform duration-500 group-hover:translate-x-3">
                    {service.title}
                  </h2>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-hivis">
                    {service.tagline.toUpperCase()}
                  </p>
                </div>

                <p className="col-span-12 text-sm leading-[1.8] text-content-body lg:col-span-5 lg:col-start-7">
                  {service.description}
                </p>

                <span className="col-span-12 font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors group-hover:text-hivis lg:col-span-1 lg:col-start-12 lg:text-right">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-slate py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-heading">
              Need all five?
              <br />
              <span className="text-hivis">That&rsquo;s the usual case.</span>
            </p>
          </div>
          <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
            <a
              href="/contact"
              className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
            >
              DISCUSS A PROJECT
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}