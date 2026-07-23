"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TopBar from "@/components/layout/TopBar";
import { hero } from "@/data/content";

const words = "Land, structure, and everything after".split(" ");

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate">
      <TopBar />

      <div className="h-1.5 w-full hazard-stripe" />

      <div className="container-cdc pt-14 pb-0">
        <div className="flex items-baseline justify-between border-b border-slate-line pb-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-content-muted">
            51.5744°N / 0.0653°E
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] text-content-muted">
            EST. 2009 — LONDON
          </span>
        </div>
      </div>

      <div className="container-cdc grid grid-cols-12 gap-y-10 pt-16 lg:pt-24">
        <motion.div style={{ y: textY }} className="col-span-12 lg:col-span-8">
          <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
            [ 01 ] PROPERTY DEVELOPMENT
          </span>

          <h1 className="mt-6 text-[clamp(2.75rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-content-heading">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pr-[0.22em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: i * 0.07, ease: [0.19, 1, 0.22, 1] }}
                >
                  {word === "after" ? <em className="not-italic text-hivis">{word}</em> : word}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>

        <div className="col-span-12 lg:col-span-1" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="col-span-12 self-end lg:col-span-3"
        >
          <p className="border-l-2 border-hivis pl-5 text-sm leading-[1.8] text-content-body">
            {hero.body}
          </p>
        </motion.div>
      </div>

      <div className="container-cdc mt-16">
        <div className="grid grid-cols-12 gap-2">
          <motion.div
            style={{ y: imgY }}
            className="relative col-span-12 h-[300px] border border-slate-line bg-slate-700 sm:h-[420px] lg:col-span-8"
          >
            <span className="absolute bottom-4 left-4 bg-slate px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-content-heading">
              FIG. 01 — RIVERSIDE / 48 UNITS
            </span>
          </motion.div>

          <div className="col-span-12 grid grid-cols-2 gap-2 lg:col-span-4 lg:grid-cols-1">
            <div className="relative h-[140px] bg-hivis sm:h-[206px]">
              <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.15em] text-content-on-hivis">
                FIG. 02
              </span>
            </div>
            <div className="relative h-[140px] border border-slate-line bg-slate-600 sm:h-[206px]">
              <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.15em] text-content-heading">
                FIG. 03
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-cdc mt-10 pb-20">
        <a
          href="/our-work"
          className="group inline-flex items-center gap-4 border-b-2 border-content-heading pb-2 font-mono text-xs tracking-[0.2em] text-content-heading transition-colors hover:border-hivis hover:text-hivis"
        >
          VIEW PROJECTS
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>
  );
}