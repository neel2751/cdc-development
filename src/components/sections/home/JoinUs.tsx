"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ui/ContactForm";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function JoinUs() {
  return (
    <section className="bg-mist py-24 lg:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="container-cdc grid grid-cols-1 items-start gap-12 lg:grid-cols-2"
      >
        <motion.div variants={fadeUp}>
          <h2 className="display-serif text-[clamp(2rem,4vw,3.25rem)] text-teal">
            Get in touch
          </h2>
          <p className="body-text mt-5 max-w-md">
            Tell us about your project and we&rsquo;ll get right back to you — usually within 24
            hours.
          </p>

          <div className="mt-10 hidden lg:block">
            <div className="relative h-64 w-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-hivis-soft via-mist to-teal-400/30" />
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="bg-teal p-8 lg:p-10">
          <ContactForm submitLabel="Submit" variant="onTeal" />
        </motion.div>
      </motion.div>
    </section>
  );
}