"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { introducing } from "@/data/content";

export default function Introducing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate py-32 lg:py-48">
      <motion.p
        style={{ x }}
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-[18vw] font-extrabold leading-none tracking-[-0.04em] text-slate-800"
      >
        UNLOCKING POTENTIAL
      </motion.p>

      <div className="container-cdc -mt-[6vw] grid grid-cols-12">
        <div className="col-span-12 lg:col-span-2">
          <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">[ 02 ]</span>
        </div>

        <div className="col-span-12 lg:col-span-9">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="max-w-4xl text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.02em] text-content-heading"
          >
            {introducing.title}
          </motion.h2>
        </div>
      </div>
    </section>
  );
}