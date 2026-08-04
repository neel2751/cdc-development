import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import { FiMapPin, FiClock, FiPhone, FiMail } from "react-icons/fi";
import { topBar } from "@/data/nav";

export const metadata: Metadata = {
  title: "Contact — CDC Property Development",
  description: "Get in touch with CDC Property Development. We respond within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's start your next project"
        subtitle="Send the address, the constraints and what you're trying to achieve. We'll come back within 24 hours."
        crumb="Contact"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div className="flex flex-col gap-6">
              <div className="border-l-2 border-teal-600 pl-5">
                <div className="mb-2 flex items-center gap-3 text-teal-600">
                  <FiMapPin size={18} />
                  <span className="text-xs font-semibold uppercase tracking-eyebrow">Studio</span>
                </div>
                <p className="text-content-ink">595a Cranbrook Road, Gants Hill, IG2 6JZ, U.K</p>
              </div>

              <div className="border-l-2 border-teal-600 pl-5">
                <div className="mb-2 flex items-center gap-3 text-teal-600">
                  <FiClock size={18} />
                  <span className="text-xs font-semibold uppercase tracking-eyebrow">Hours</span>
                </div>
                <div className="space-y-1 text-content-ink">
                  <p>Mon – Fri: 10:00 AM – 7:00 PM</p>
                  <p>Saturday: 10:00 AM – 5:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              <div className="border-l-2 border-teal-600 pl-5">
                <div className="mb-2 flex items-center gap-3 text-teal-600">
                  <FiPhone size={18} />
                  <span className="text-xs font-semibold uppercase tracking-eyebrow">Direct</span>
                </div>
                <a href={topBar.phoneHref} className="block text-content-ink hover:text-teal-600">
                  {topBar.phone}
                </a>
                <a href={topBar.emailHref} className="mt-1 flex items-center gap-2 text-content-ink hover:text-teal-600">
                  <FiMail size={15} />
                  {topBar.email}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-teal p-8 lg:p-10">
              <h2 className="display-serif text-2xl text-white">Send an enquiry</h2>
              <div className="mt-8">
                <ContactForm submitLabel="Send Enquiry" variant="onTeal" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}