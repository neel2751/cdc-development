"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-62%"]);

  return (
    <section ref={ref} className="relative h-[280vh] bg-slate-800">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="container-cdc mb-12">
          <div className="flex items-baseline justify-between border-b border-slate-line pb-6">
            <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
              [ 08 ] TESTIMONIALS
            </span>
            <span className="font-mono text-[11px] tracking-[0.15em] text-content-muted">
              SCROLL →
            </span>
          </div>
          <h2 className="mt-8 max-w-2xl text-[clamp(1.85rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.02em] text-content-heading">
            {testimonials.title}
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-6 pl-[5vw]">
          {testimonials.items.map((item, i) => (
            <article
              key={i}
              className="flex w-[85vw] shrink-0 flex-col justify-between border border-slate-line bg-slate p-8 sm:w-[60vw] lg:w-[40vw] lg:p-12"
            >
              <div>
                <span className="font-mono text-[11px] tracking-[0.15em] text-hivis">
                  /0{i + 1}
                </span>
                <p className="mt-6 text-base leading-[1.75] text-content-heading lg:text-lg">
                  {item.quote}
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-slate-line pt-6">
                <span className="text-sm font-semibold tracking-wide text-content-heading">
                  {item.name}
                </span>
                <span className="font-mono text-[10px] tracking-[0.15em] text-content-muted">
                  VERIFIED CLIENT
                </span>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}