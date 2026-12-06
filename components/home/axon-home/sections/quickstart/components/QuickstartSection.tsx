"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "../../../shared/components/SectionHeader";
import { QUICKSTART_LINKS } from "../model/quickstartLinks";

const ROW_EASE = [0.22, 1, 0.36, 1] as const;

export function QuickstartSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative border-y border-white/[0.06] px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <SectionHeader
          eyebrow="Start here"
          title="From zero to flow in three steps."
          description="A focused path through installation, workspace setup, and the tools that make Axon feel fast."
        />
        <div className="overflow-hidden rounded-xl border border-white/[0.14] bg-[#0a0a0c] divide-y divide-white/[0.06]">
          {QUICKSTART_LINKS.map((item, index) => (
            <motion.div
              key={item.href}
              initial={reduceMotion ? false : { opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: ROW_EASE }}
            >
              <Link
                href={item.href}
                className="group flex items-center gap-5 px-5 py-5 transition-colors hover:bg-[#101012]"
              >
                <span className="font-code flex size-8 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-[#101012] text-xs text-[#a1a4a5] transition group-hover:text-[#fcfdff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-medium text-[#fcfdff]/[0.86] transition group-hover:text-[#fcfdff]">
                  {item.title}
                </span>
                <ArrowRight className="ml-auto size-4 text-[#464a4d] transition group-hover:translate-x-1 group-hover:text-[#fcfdff]" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
