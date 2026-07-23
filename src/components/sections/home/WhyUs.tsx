"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { whyUs } from "@/data/content";

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const blockY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-hivis py-28 lg:py-40">
      <motion.div
        style={{ y: blockY, rotate }}
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 border-[3px] border-content-on-hivis/20 lg:h-[420px] lg:w-[420px]"
      />

      <div className="container-cdc relative grid grid-cols-12 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <span className="font-mono text-[11px] tracking-[0.25em] text-content-on-hivis/60">
            [ 06 ] WHY US
          </span>

          <h2 className="mt-6 max-w-2xl text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-on-hivis">
            {whyUs.title}
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-24">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="border-t-2 border-content-on-hivis pt-6 text-sm leading-[1.85] text-content-on-hivis/80"
          >
            {whyUs.body}
          </motion.p>

          <a
            href="/why-us"
            className="group mt-9 inline-flex items-center gap-4 bg-content-on-hivis px-7 py-4 font-mono text-xs tracking-[0.2em] text-hivis transition-colors hover:bg-slate-800"
          >
            READ MORE
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}