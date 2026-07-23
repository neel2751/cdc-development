"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type AccordionItem = {
  question: string;
  answer: string;
};

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-slate-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-slate-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-baseline gap-5 py-7 text-left"
            >
              <span
                className={`font-mono text-[11px] tracking-[0.15em] transition-colors ${
                  isOpen ? "text-hivis" : "text-content-muted"
                }`}
              >
                /{String(i + 1).padStart(2, "0")}
              </span>

              <span
                className={`flex-1 text-lg font-semibold leading-snug tracking-[-0.01em] transition-colors sm:text-xl ${
                  isOpen ? "text-hivis" : "text-content-heading group-hover:text-hivis"
                }`}
              >
                {item.question}
              </span>

              <span className="relative mt-2 h-3 w-3 shrink-0">
                <span
                  className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 transition-colors ${
                    isOpen ? "bg-hivis" : "bg-content-muted"
                  }`}
                />
                <span
                  className={`absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 transition-all duration-300 ${
                    isOpen ? "rotate-90 bg-hivis opacity-0" : "bg-content-muted"
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-8 pl-[3.4rem] text-sm leading-[1.85] text-content-body">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}