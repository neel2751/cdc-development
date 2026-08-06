"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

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
    body: "Keeping the nation's homes, offices, shops and public spaces clean, safe and healthy.",
    href: "/services/design",
    img: "/images/maintain.webp",
  },
];

export default function AbilityBlocks() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="bg-paper">
      <div
        className="flex h-[420px] flex-col gap-1 lg:h-[600px] lg:flex-row"
        onMouseLeave={() => setHovered(null)}
      >
        {tiles.map((tile, i) => {
          const isOpen = hovered === i;
          const isHidden = hovered !== null && !isOpen;

          return (
            <Link
              key={tile.title}
              href={tile.href}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              className={`group relative block min-w-0 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isHidden ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
              style={{
                flexGrow: isHidden ? 0 : 1,
                flexBasis: isOpen ? "100%" : "0%",
              }}
            >
              <Image
                src={tile.img}
                alt={tile.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 transition-colors duration-500 ${
                  isOpen
                    ? "bg-gradient-to-t from-teal/90 via-teal/10 to-transparent"
                    : "bg-teal/55"
                }`}
              />

              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                <h3 className="whitespace-nowrap text-2xl font-bold text-white lg:text-3xl">
                  {tile.title}
                </h3>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    isOpen ? "mt-3 max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="max-w-xl text-sm text-white/90 lg:text-base">{tile.body}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Discover more
                    <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}