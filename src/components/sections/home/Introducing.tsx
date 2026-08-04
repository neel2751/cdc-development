"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Introducing() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="container-cdc"
      >
        <motion.p variants={fadeUp} className="text-2xl font-bold text-teal-600 lg:text-3xl">
          Who we help
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="display-serif mt-4 max-w-4xl text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.15] text-teal"
        >
          Putting people, places and planet into every decision. That is how we thrive.
        </motion.h2>
      </motion.div>
    </section>
  );
}