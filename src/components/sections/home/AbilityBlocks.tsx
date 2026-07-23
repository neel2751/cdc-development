"use client";

import { motion } from "framer-motion";
import { abilityBlocks } from "@/data/content";

export default function AbilityBlocks() {
  return (
    <div className="bg-slate">
      {abilityBlocks.map((block, bi) => {
        const isOffset = bi % 2 === 1;

        return (
          <section
            key={bi}
            className={
              bi === 1
                ? "border-y border-slate-line bg-slate-800 py-24 lg:py-32"
                : "py-20 lg:py-28"
            }
          >
            <div className="container-cdc grid grid-cols-12 gap-y-12">
              <div className="col-span-12 lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                  <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
                    [ 0{bi + 3} ] {block.kicker.toUpperCase()}
                  </span>
                  <h3 className="mt-5 max-w-xs text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-content-heading lg:text-4xl">
                    {block.title}
                  </h3>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7 lg:col-start-6">
                <ul>
                  {block.cards.map((card, ci) => (
                    <motion.li
                      key={ci}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.7, delay: ci * 0.1, ease: [0.19, 1, 0.22, 1] }}
                      className={`group border-t border-slate-line py-8 last:border-b ${
                        isOffset && ci === 1 ? "lg:pl-12" : ""
                      }`}
                    >
                      <div className="flex items-baseline gap-6">
                        <span className="font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors group-hover:text-hivis">
                          /0{ci + 1}
                        </span>
                        <div className="flex-1">
                          <h4 className="text-2xl font-semibold leading-tight text-content-heading transition-colors group-hover:text-hivis lg:text-[1.75rem]">
                            {card.title}
                          </h4>
                          <p className="mt-3 max-w-xl text-sm leading-[1.8] text-content-body">
                            {card.body}
                          </p>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}