"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";
import { maskUp, fadeUp, staggerContainer } from "@/lib/motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumb?: string;
};

export default function PageHero({ eyebrow, title, subtitle, crumb }: PageHeroProps) {
  return (
    <section className="bg-teal pt-[112px]">
      <div className="container-cdc py-20 lg:py-28">
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm text-content-on-teal/70"
        >
          <Link href="/" className="transition-colors hover:text-hivis">
            Home
          </Link>
          <FiChevronRight size={15} />
          <span className="text-hivis">{crumb || title}</span>
        </motion.nav>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="mt-8"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-eyebrow text-hivis">
            {eyebrow}
          </motion.p>

          <h1 className="mt-4 overflow-hidden">
            <motion.span
              variants={maskUp}
              className="display-serif inline-block text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.05] text-white"
            >
              {title}
            </motion.span>
          </h1>

          {subtitle && (
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-relaxed text-content-on-teal/85">
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}