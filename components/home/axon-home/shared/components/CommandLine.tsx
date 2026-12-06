"use client";

import { motion } from "framer-motion";

export function CommandLine({
  command,
  result,
  delay,
}: {
  command: string;
  result: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className="font-code text-sm"
    >
      <div className="text-[#fcfdff]">
        <span className="mr-2 text-[#11ff99]">›</span>
        {command}
      </div>
      <p className="mt-1 pl-4 text-xs text-[#888e90]">{result}</p>
    </motion.div>
  );
}
