"use client";

import { motion } from "framer-motion";
import { areasExpertise } from "@/data/content";

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-12",
];

const tones = [
  "bg-slate-800 text-content-heading",
  "bg-hivis text-content-on-hivis",
  "bg-slate-700 text-content-heading",
  "bg-safety text-content-on-hivis",
  "bg-slate-800 text-content-heading",
];

const heights = [
  "min-h-[380px]",
  "min-h-[380px]",
  "min-h-[340px]",
  "min-h-[340px]",
  "min-h-[300px]",
];

export default function ExpertiseGrid() {
  return (
    <section className="bg-slate py-24 lg:py-32">
      <div className="container-cdc grid grid-cols-12 gap-3">
        {areasExpertise.cards.map((card, i) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: (i % 2) * 0.12, ease: [0.19, 1, 0.22, 1] }}
            className={`group relative col-span-12 flex flex-col justify-between overflow-hidden border border-slate-line p-8 lg:p-12 ${spans[i]} ${tones[i]} ${heights[i]}`}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] opacity-50">
                /0{i + 1}
              </span>
              <span className="font-mono text-[10px] tracking-[0.15em] opacity-40">
                CDC
              </span>
            </div>

            <div>
              <h3 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
                {card.title}
              </h3>
              <p className="mt-5 max-w-xl text-sm leading-[1.8] opacity-75">
                {card.body}
              </p>
            </div>

            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-10 -right-4 select-none text-[9rem] font-extrabold leading-none tracking-tighter opacity-[0.07] transition-transform duration-700 group-hover:-translate-y-3"
            >
              0{i + 1}
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}