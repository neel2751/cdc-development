import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy — CDC Property Development",
  description: "How CDC Property Development collects, uses and protects your information.",
};

const sections = [
  {
    heading: "Information we collect",
    body: "We collect what you give us directly — name, email, phone number and project details submitted through an enquiry or job application. Nothing more.",
  },
  {
    heading: "How we use it",
    body: "To respond to enquiries, deliver our services, process applications, and send updates relevant to your project. We do not use your details for unrelated marketing.",
  },
  {
    heading: "Data protection",
    body: "Appropriate technical and organisational measures are in place to protect personal data against unauthorised access, alteration or disclosure.",
  },
  {
    heading: "Sharing",
    body: "We do not sell personal data. Information is shared with trusted partners only where necessary to deliver a project, under confidentiality obligations.",
  },
  {
    heading: "Your rights",
    body: "You may access, correct or request deletion of your personal data at any time. Write to info@cdc.construction to exercise these rights.",
  },
  {
    heading: "Contact",
    body: "Questions about this policy go to info@cdc.construction, or 595a Cranbrook Road, Gants Hill, IG2 6JZ, United Kingdom.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 12 ] Legal"
        title="Privacy policy"
        subtitle="How your information is handled. Last updated June 2026."
        crumb="Privacy"
        index="12"
      />

      <section className="bg-slate">
        <div className="container-cdc">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 0.05}>
              <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-4 border-b border-slate-line py-12">
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-hivis lg:col-span-1">
                  /{String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="col-span-10 text-xl font-semibold tracking-[-0.01em] text-content-heading lg:col-span-4 lg:text-2xl">
                  {section.heading}
                </h2>
                <p className="col-span-12 text-sm leading-[1.85] text-content-body lg:col-span-6 lg:col-start-7">
                  {section.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bg-slate pb-24" />
    </>
  );
}