"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

const partners = [
  "Royal College of Surgeons",
  "DLA Piper",
  "Marks & Spencer",
  "Landsec",
  "Public Health England",
  "Institute of Food Research",
];

export default function MaximiseValue() {
  return (
    <section className="border-y border-line bg-paper py-16">
      <div className="container-cdc">
        <p className="text-center text-sm font-medium uppercase tracking-eyebrow text-content-muted">
          Trusted by leading organisations
        </p>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-10 grid grid-cols-2 items-center gap-8 sm:grid-cols-3 lg:grid-cols-6"
        >
          {partners.map((name) => (
            <motion.div
              key={name}
              variants={fadeUp}
              className="flex items-center justify-center text-center text-sm font-semibold text-content-muted grayscale transition-all hover:text-teal hover:grayscale-0"
            >
              {name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}