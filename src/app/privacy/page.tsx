import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy — CDC Property Development",
  description: "How CDC Property Development collects, uses and protects your information.",
};

const sections = [
  { heading: "Information we collect", body: "We collect what you give us directly — name, email, phone number and project details submitted through an enquiry or job application. Nothing more." },
  { heading: "How we use it", body: "To respond to enquiries, deliver our services, process applications, and send updates relevant to your project. We do not use your details for unrelated marketing." },
  { heading: "Data protection", body: "Appropriate technical and organisational measures are in place to protect personal data against unauthorised access, alteration or disclosure." },
  { heading: "Sharing", body: "We do not sell personal data. Information is shared with trusted partners only where necessary to deliver a project, under confidentiality obligations." },
  { heading: "Your rights", body: "You may access, correct or request deletion of your personal data at any time. Write to info@cdc.construction to exercise these rights." },
  { heading: "Contact", body: "Questions about this policy go to info@cdc.construction, or 595a Cranbrook Road, Gants Hill, IG2 6JZ, United Kingdom." },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        subtitle="How your information is handled. Last updated June 2026."
        crumb="Privacy"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc max-w-3xl">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 0.05}>
              <div className="border-b border-line py-10">
                <h2 className="text-xl font-bold text-content-ink lg:text-2xl">{section.heading}</h2>
                <p className="body-text mt-3">{section.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}