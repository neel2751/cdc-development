"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { workingWithUs } from "@/data/content";

type Item = { title: string; body: string; tag: string };

function PhaseRow({ item, index, offset }: { item: Item; index: number; offset: number }) {
  const [hover, setHover] = useState(false);
  const n = String(index + offset + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative border-b border-slate-line"
    >
      <div
        className={`absolute inset-0 origin-left bg-hivis transition-transform duration-500 ease-out ${
          hover ? "scale-x-100" : "scale-x-0"
        }`}
      />

      <div className="relative grid grid-cols-12 items-baseline gap-4 py-7 lg:py-9">
        <span
          className={`col-span-2 font-mono text-[11px] tracking-[0.15em] transition-colors duration-300 lg:col-span-1 ${
            hover ? "text-content-on-hivis" : "text-content-muted"
          }`}
        >
          /{n}
        </span>

        <h4
          className={`col-span-10 text-2xl font-semibold leading-tight tracking-[-0.01em] transition-all duration-300 lg:col-span-4 lg:text-[1.9rem] ${
            hover ? "translate-x-2 text-content-on-hivis" : "text-content-heading"
          }`}
        >
          {item.title}
          {item.tag && (
            <sup
              className={`ml-2 align-super font-mono text-[9px] tracking-[0.15em] ${
                hover ? "text-content-on-hivis" : "text-hivis"
              }`}
            >
              {item.tag.toUpperCase()}
            </sup>
          )}
        </h4>

        <p
          className={`col-span-12 text-sm leading-[1.75] transition-colors duration-300 lg:col-span-6 lg:col-start-7 ${
            hover ? "text-content-on-hivis/80" : "text-content-body"
          }`}
        >
          {item.body}
        </p>
      </div>
    </motion.div>
  );
}

export default function WorkingWithUs() {
  return (
    <section className="border-t border-slate-line bg-slate py-24 lg:py-36">
      <div className="container-cdc">
        <div className="grid grid-cols-12 gap-y-8 pb-16">
          <div className="col-span-12 lg:col-span-4">
            <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
              [ 10 ] {workingWithUs.eyebrow.toUpperCase()}
            </span>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <h2 className="text-[clamp(1.85rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.02em] text-content-heading">
              {workingWithUs.title}
            </h2>
          </div>
        </div>

        <p className="border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
          ADVANCED
        </p>
        {workingWithUs.advanced.map((item, i) => (
          <PhaseRow key={item.title} item={item} index={i} offset={0} />
        ))}

        <p className="mt-16 border-b border-slate-line pb-3 font-mono text-[10px] tracking-[0.25em] text-content-muted">
          BASE
        </p>
        {workingWithUs.base.map((item, i) => (
          <PhaseRow key={item.title} item={item} index={i} offset={3} />
        ))}

        <div className="mt-20 grid grid-cols-12">
          <div className="col-span-12 border-l-2 border-hivis pl-6 lg:col-span-6 lg:col-start-7">
            <h4 className="text-xl font-bold text-content-heading">
              {workingWithUs.help.title}
            </h4>
            <p className="mt-2 text-sm leading-[1.8] text-content-body">
              {workingWithUs.help.body}{" "}
              
              <a
                href={`mailto:${workingWithUs.help.email}`}
                className="text-hivis underline underline-offset-4"
              >
                {workingWithUs.help.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}