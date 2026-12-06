"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { PointerEvent } from "react";
import type { DocLink } from "../model/docLink";

const CARD_EASE = [0.22, 1, 0.36, 1] as const;

export function FeatureCard({
  item,
  index,
  reduceMotion,
}: {
  item: DocLink;
  index: number;
  reduceMotion: boolean;
}) {
  const Icon = item.icon;

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06, ease: CARD_EASE }}
    >
      <Link
        href={item.href}
        onPointerMove={handlePointerMove}
        className="rs-spotlight-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.14] bg-[#0a0a0c] p-7 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#101012]"
      >
        <div className="flex size-10 items-center justify-center rounded-lg border border-white/[0.14] bg-[#101012] text-[#fcfdff]/[0.86] transition duration-300 group-hover:-rotate-3 group-hover:text-[#fcfdff]">
          <Icon className="size-4.5" />
        </div>
        <div className="mt-7 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-medium text-[#fcfdff]">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#a1a4a5] transition group-hover:text-[#fcfdff]/[0.72]">
              {item.description}
            </p>
          </div>
          <ArrowRight className="mt-1 size-4 shrink-0 -translate-x-1 text-[#464a4d] opacity-0 transition group-hover:translate-x-0 group-hover:text-[#fcfdff] group-hover:opacity-100" />
        </div>
      </Link>
    </motion.div>
  );
}
