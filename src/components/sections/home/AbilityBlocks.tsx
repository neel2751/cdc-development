"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

const tiles = [
  {
    title: "Develop",
    body: "Investing in communities — land, residential placemaking and commercial development.",
    href: "/services/structuring",
    img: "/images/develop.webp",
  },
  {
    title: "Build",
    body: "Passionate about building a better tomorrow for everybody.",
    href: "/services/construction",
    img: "/images/build.webp",
  },
  {
    title: "Maintain",
    body: "Keeping the nation's homes, offices, shops and public spaces clean, safe and efficient.",
    href: "/services/design",
    img: "/images/maintain.webp",
  },
];

export default function AbilityBlocks() {
  return (
    <section className="bg-paper pb-8">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-1 md:grid-cols-3"
      >
        {tiles.map((tile) => (
          <motion.div key={tile.title} variants={fadeUp}>
            <Link
              href={tile.href}
              className="group relative block h-[440px] overflow-hidden lg:h-[560px]"
            >
              <Image
                src={tile.img}
                alt={tile.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-8">
                <h3 className="text-3xl font-bold text-white lg:text-4xl">{tile.title}</h3>
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="pt-4 text-white/90">{tile.body}</p>
                  </div>
                </div>
                <span className="mt-5 inline-flex h-11 w-11 items-center justify-center bg-teal-600 text-white transition-colors group-hover:bg-hivis group-hover:text-teal">
                  <FiArrowRight size={20} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}