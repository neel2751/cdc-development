"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { projects } from "@/data/projects";

const projectImages = [
  "/images/maintain.webp",
  "/images/develop.webp",
  "/images/build.webp",
  "/images/hero.webp",
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = projects.length;
  const project = projects[index];
  const img = projectImages[index % projectImages.length];

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);

  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="container-cdc">
        <p className="eyebrow">Our portfolio</p>
        <h2 className="mt-4 text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-content-ink">
          Explore our work
        </h2>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <span className="inline-block bg-teal px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  {project.category}
                </span>
                <h3 className="mt-6 text-3xl font-bold text-content-ink lg:text-4xl">
                  {project.title}
                </h3>
                <p className="body-text mt-4 max-w-md">{project.summary}</p>
                <Link
                  href={`/our-work/${project.slug}`}
                  className="mt-8 inline-block bg-teal-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-teal"
                >
                  View project
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex items-center gap-6">
              <span className="text-lg font-bold text-content-ink">
                {index + 1}
                <span className="text-content-muted">/{total}</span>
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous project"
                  className="flex h-12 w-12 items-center justify-center bg-teal-600 text-white transition-colors hover:bg-teal"
                >
                  <FiArrowLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next project"
                  className="flex h-12 w-12 items-center justify-center bg-teal-600 text-white transition-colors hover:bg-teal"
                >
                  <FiArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="relative h-[360px] overflow-hidden lg:h-[520px]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image src={img} alt={project.title} fill className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}