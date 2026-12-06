"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { StatNumber } from "./StatNumber";
import { STATS } from "../model/stats";

export function StatsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  // One observer for the whole grid keeps every counter in sync and avoids
  // per-span observers that can miss short inline elements at some widths.
  const active = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <section className="border-b border-white/[0.06] px-5 py-14 sm:px-8">
      <div
        ref={gridRef}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="border-l border-white/[0.06] pl-6 first:border-l-0 first:pl-0 lg:pl-8 lg:first:pl-0"
          >
            <p className="font-display text-4xl leading-none tracking-[-0.03em] text-[#fcfdff] sm:text-5xl">
              <StatNumber
                value={stat.value}
                suffix={stat.suffix}
                active={active}
              />
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#888e90]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
