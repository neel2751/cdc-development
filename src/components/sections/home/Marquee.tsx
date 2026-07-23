"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { marqueeItems } from "@/data/content";

export default function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const skew = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2]);

  const row = [...marqueeItems, ...marqueeItems];

  return (
    <section ref={ref} className="overflow-hidden bg-slate py-0">
      <div className="h-1.5 w-full hazard-stripe" />

      <motion.div style={{ skewY: skew }} className="border-y border-slate-line bg-hivis py-6">
        <div className="flex w-max animate-marquee items-center">
          {row.map((item, i) => (
            <div key={i} className="flex items-center whitespace-nowrap px-6">
              <span className="text-2xl font-extrabold tracking-[-0.02em] text-content-on-hivis lg:text-4xl">
                {item}
              </span>
              <span className="ml-6 font-mono text-xs text-content-on-hivis/50">+</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="h-1.5 w-full hazard-stripe" />
    </section>
  );
}