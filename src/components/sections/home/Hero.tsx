"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import CountUp from "@/components/ui/CountUp";
import { hero, stats } from "@/data/content";
import { maskUp, staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative min-h-[92vh] overflow-hidden pt-[112px]">
        <div className="absolute inset-0 -z-10">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/hero.jpg"
            className="h-full w-full object-cover"
          >
            <source src="/images/video/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-teal/90 via-teal/70 to-teal/30" />
        </div>
        <div className="container-cdc flex min-h-[calc(92vh-112px)] flex-col justify-center py-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <h1 className="text-[clamp(2.75rem,7vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-white">
              <span className="block overflow-hidden">
                <motion.span variants={maskUp} className="inline-block">
                  <span className="text-hivis">Re</span>imagining places
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={maskUp} className="inline-block">
                  for people to thrive.
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-lg text-lg leading-relaxed text-white/90"
            >
              {hero.body}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10">
              <Link
                href="/career"
                className="inline-block bg-teal-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-teal-400"
              >
                Careers with us
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-14 flex flex-col items-center gap-2 self-center text-white/80"
          >
            <FiChevronDown className="animate-bounce" size={22} />
            <span className="text-xs font-medium tracking-wide">Scroll down</span>
          </motion.div>
        </div>
      </div>

      <div className="container-cdc relative z-10 -mt-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="bg-statcard p-6 shadow-stat lg:p-8"
            >
              <p className="text-3xl font-extrabold text-white lg:text-4xl">
                {stat.prefix}
                <CountUp value={stat.value} decimals={stat.value % 1 !== 0 ? 2 : 0} />
                {stat.suffix}
              </p>
              <p className="mt-2 text-sm text-white/70">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}