"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumb?: string;
  index?: string;
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  crumb,
  index = "01",
}: PageHeroProps) {
  const words = title.split(" ");

  return (
    <section className="relative overflow-hidden border-b border-slate-line bg-slate pt-32 lg:pt-40">
      <div className="container-cdc">
        <div className="flex items-baseline justify-between border-b border-slate-line pb-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-content-muted">
            <Link href="/" className="transition-colors hover:text-hivis">
              HOME
            </Link>
            <span className="mx-2">/</span>
            <span className="text-hivis">{(crumb || title).toUpperCase()}</span>
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] text-content-muted">
            [ {index} ]
          </span>
        </div>

        <div className="grid grid-cols-12 gap-y-8 pb-20 pt-16 lg:pb-28">
          <div className="col-span-12 lg:col-span-8">
            <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
              {eyebrow.toUpperCase()}
            </span>

            <h1 className="mt-6 text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-content-heading">
              {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pr-[0.22em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.06, ease: [0.19, 1, 0.22, 1] }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          {subtitle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="col-span-12 self-end lg:col-span-3 lg:col-start-10"
            >
              <p className="border-l-2 border-hivis pl-5 text-sm leading-[1.85] text-content-body">
                {subtitle}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}