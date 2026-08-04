"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiHome, FiShield, FiBookOpen, FiAlertCircle, FiPlusCircle,
  FiGrid, FiTruck, FiAward, FiMapPin, FiShoppingBag, FiActivity, FiFlag,
} from "react-icons/fi";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

const sectors = [
  { label: "Commercial", icon: FiGrid },
  { label: "Defence", icon: FiShield },
  { label: "Education", icon: FiBookOpen },
  { label: "Emergency Services", icon: FiAlertCircle },
  { label: "Healthcare", icon: FiPlusCircle },
  { label: "Housing", icon: FiHome },
  { label: "Industrial", icon: FiTruck },
  { label: "Justice", icon: FiFlag },
  { label: "Land", icon: FiMapPin },
  { label: "Retail & high street", icon: FiShoppingBag },
  { label: "Science & Technology", icon: FiActivity },
  { label: "Sport & Leisure", icon: FiAward },
];

export default function WhyUs() {
  return (
    <section className="bg-mist py-24 lg:py-32">
      <div className="container-cdc">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7 }}
          className="max-w-2xl text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-content-ink"
        >
          Supporting the public and private sectors
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {sectors.map((sector) => (
            <motion.div key={sector.label} variants={fadeUp}>
              <Link
                href="/services"
                className="group flex items-center gap-4 border-b border-line py-4 transition-colors hover:border-teal-600"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-teal text-white transition-colors group-hover:bg-teal-600">
                  <sector.icon size={22} />
                </span>
                <span className="flex-1 font-medium text-content-ink">{sector.label}</span>
                <span className="text-teal-600 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}