"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.19, 1, 0.22, 1] },
  },
};

type RevealProps = {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  amount?: number;
};

export default function Reveal({
  children,
  variants = defaultVariants,
  className,
  delay = 0,
  amount = 0.3,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}