"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const STAGGER_DELAY_S = 0.08;

export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: STAGGER_DELAY_S,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
