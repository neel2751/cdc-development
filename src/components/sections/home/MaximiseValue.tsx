"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { maximise } from "@/data/content";

export default function MaximiseValue() {
  const [active, setActive] = useState(0);

  return (
    <section className="border-b border-slate-line bg-slate py-24 lg:py-36">
      <div className="container-cdc">
        <div className="grid grid-cols-12 gap-y-8 border-b border-slate-line pb-14">
          <div className="col-span-12 lg:col-span-3">
            <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
              [ 07 ] VALUE UPLIFT
            </span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="max-w-3xl text-[clamp(1.85rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.02em] text-content-heading">
              {maximise.title}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12">
          <div className="col-span-12 lg:col-span-7">
            {maximise.items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group block w-full border-b border-slate-line py-7 text-left"
              >
                <div className="flex items-center gap-6">
                  <span
                    className={`font-mono text-[11px] tracking-[0.15em] transition-colors ${
                      active === i ? "text-hivis" : "text-content-muted"
                    }`}
                  >
                    /0{i + 1}
                  </span>
                  <span
                    className={`flex-1 text-2xl font-semibold leading-tight transition-all duration-300 lg:text-[2rem] ${
                      active === i
                        ? "translate-x-2 text-hivis"
                        : "text-content-heading/50"
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-32 lg:pt-14">
              <div className="relative h-56 w-full bg-slate-700 lg:h-72">
                <div className="absolute inset-0 border border-slate-line" />
                <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.15em] text-content-muted">
                  FIG. 0{active + 4}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="mt-6 text-sm leading-[1.85] text-content-body"
                >
                  {maximise.items[active].body}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}