"use client";

import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";
import { stats } from "@/data/content";

export default function Stats() {
  return (
    <section className="border-y border-slate-line bg-slate">
      <div className="container-cdc">
        <div className="grid grid-cols-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`col-span-12 py-12 sm:col-span-4 lg:py-20 ${
                i > 0 ? "border-t border-slate-line sm:border-l sm:border-t-0 sm:pl-8" : ""
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
                {stat.label.toUpperCase()}
              </span>

              <p className="mt-4 text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-none tracking-[-0.04em] text-content-heading">
                <CountUp
                  value={stat.value}
                  decimals={stat.value % 1 !== 0 ? 2 : 0}
                />
                <span className="text-hivis">{stat.suffix}</span>
              </p>

              <p className="mt-4 text-sm text-content-body">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}