import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import { topBar } from "@/data/nav";

export const metadata: Metadata = {
  title: "Contact — CDC Property Development",
  description: "Get in touch with CDC Property Development. We respond within 24 hours.",
};

const details = [
  {
    code: "ADDR",
    label: "Studio",
    lines: ["595a Cranbrook Road", "Gants Hill, IG2 6JZ", "United Kingdom"],
  },
  {
    code: "HRS",
    label: "Hours",
    lines: ["Mon–Fri  10:00 — 19:00", "Saturday  10:00 — 17:00", "Sunday  Closed"],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 07 ] Contact"
        title="Tell us about the site"
        subtitle="Send the address, the constraints and what you're trying to achieve. We'll come back within 24 hours."
        crumb="Contact"
        index="07"
      />

      <section className="bg-slate py-20 lg:py-28">
        <div className="container-cdc grid grid-cols-12 gap-y-16">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              {details.map((d) => (
                <div key={d.code} className="mb-12">
                  <div className="flex items-baseline gap-4 border-b border-slate-line pb-3">
                    <span className="font-mono text-[11px] tracking-[0.15em] text-hivis">
                      {d.code}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
                      {d.label.toUpperCase()}
                    </span>
                  </div>
                  <div className="mt-5 space-y-1.5">
                    {d.lines.map((line) => (
                      <p key={line} className="text-base leading-[1.6] text-content-heading">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              <div>
                <div className="flex items-baseline gap-4 border-b border-slate-line pb-3">
                  <span className="font-mono text-[11px] tracking-[0.15em] text-hivis">DIR</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
                    DIRECT
                  </span>
                </div>
                <div className="mt-5 space-y-2">
                  <a
                    href={topBar.phoneHref}
                    className="block text-base text-content-heading transition-colors hover:text-hivis"
                  >
                    {topBar.phone}
                  </a>
                  <a
                    href={topBar.emailHref}
                    className="block text-base text-content-heading transition-colors hover:text-hivis"
                  >
                    {topBar.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
                ENQUIRY FORM
              </p>
              <div className="pt-10">
                <ContactForm submitLabel="Send Enquiry" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}