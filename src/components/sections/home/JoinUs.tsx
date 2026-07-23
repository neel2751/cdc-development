"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { joinUs } from "@/data/content";

export default function JoinUs() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.88, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="bg-slate pb-28 pt-16 lg:pb-40">
      <motion.div
        style={{ scale }}
        className="relative h-[55vh] w-full overflow-hidden border-y border-slate-line lg:h-[85vh]"
      >
        <motion.div
          style={{ y: imgY }}
          className="absolute inset-[-10%] bg-slate-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate via-transparent to-transparent" />

        <span className="absolute bottom-6 left-6 bg-slate px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-content-heading">
          FIG. 11 — DESIGN &amp; BUILD
        </span>
        <span className="absolute right-6 top-6 font-mono text-[10px] tracking-[0.15em] text-content-heading/60">
          [ 11 ]
        </span>
      </motion.div>

      <div className="container-cdc mt-16 grid grid-cols-12 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="max-w-2xl text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-content-heading">
            {joinUs.title}
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-4">
          <p className="border-t border-slate-line pt-6 text-sm leading-[1.85] text-content-body">
            {joinUs.body}
          </p>

          
          <a
            href="/contact"
            className="group mt-9 inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
          >
            {joinUs.cta.toUpperCase()}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}