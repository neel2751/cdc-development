"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { posts } from "@/data/posts";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

const filters = ["Type", "Service", "Sector", "Topic"];
const postImages = ["/images/build.webp", "/images/develop.webp", "/images/maintain.webp", "/images/hero.webp"];

export default function AreasOfExpertise() {
  const items = posts.slice(0, 4);

  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="container-cdc">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-extrabold tracking-[-0.02em] text-content-ink">
            Our latest insights
          </h2>
          <Link
            href="/blog"
            className="inline-block bg-teal-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal"
          >
            View all insights
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className="flex items-center gap-2 border border-line bg-paper px-5 py-3 text-sm font-medium text-content-body transition-colors hover:border-teal-600"
            >
              {f}
              <span className="text-content-muted">▾</span>
            </button>
          ))}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((post, i) => (
            <motion.div key={post.slug} variants={fadeUp}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={postImages[i % postImages.length]}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-teal px-3 py-1 text-xs font-semibold text-white">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col bg-mist p-6">
                  <h3 className="text-lg font-bold leading-snug text-content-ink transition-colors group-hover:text-teal-600">
                    {post.title}
                  </h3>
                  <span className="link-arrow mt-6">
                    Read more
                    <FiArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}