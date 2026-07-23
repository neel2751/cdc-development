"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { areasExpertise } from "@/data/content";

export default function AreasOfExpertise() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate pt-28 lg:pt-40">
      <div className="container-cdc">
        <div className="grid grid-cols-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
              [ 09 ] HOW WE HELP
            </span>
            <h2 className="mt-6 text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-content-heading">
              Areas of
              <br />
              <span className="text-hivis">Expertise</span>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7 }}
              className="border-t border-slate-line pt-6 text-sm leading-[1.85] text-content-body"
            >
              {areasExpertise.lead.body}
            </motion.p>
          </div>
        </div>
      </div>

      <motion.div style={{ y }} className="container-cdc mt-20">
        <div className="relative h-[320px] w-full border border-slate-line bg-slate-700 lg:h-[480px]">
          <div className="absolute left-0 top-0 h-full w-px bg-slate-line" />
          <div className="absolute left-1/3 top-0 h-full w-px bg-slate-line/60" />
          <div className="absolute left-2/3 top-0 h-full w-px bg-slate-line/60" />

          <span className="absolute bottom-5 left-5 bg-slate px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-content-heading">
            FIG. 10 — PORTFOLIO OVERVIEW
          </span>
          <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.15em] text-content-muted">
            SCALE 1:200
          </span>
        </div>
      </motion.div>
    </section>
  );
}