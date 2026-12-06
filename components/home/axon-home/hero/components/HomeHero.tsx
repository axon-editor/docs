"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, GitBranch } from "lucide-react";
import { useHeroMessages } from "../state/useHeroMessages";
import { HeroBackdrop } from "./HeroBackdrop";
import { WorkspacePreview } from "./WorkspacePreview";

const ENTER_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The home hero. Resend's loudest element is the oversized serif headline, so
 * the CTA stays a single white rectangle and everything else recedes into the
 * black canvas. The rotating line is the only motion above the fold.
 */
export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const { index, message } = useHeroMessages(Boolean(reduceMotion));

  return (
    <section className="relative px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:pb-32 lg:pt-28">
      <HeroBackdrop />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: ENTER_EASE }}
          className="mx-auto max-w-5xl text-center"
        >
          <Link
            href="/docs/updates"
            className="group mb-9 inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0a0a0c] px-3.5 py-1.5 text-xs font-medium text-[#a1a4a5] transition hover:border-white/25 hover:text-[#fcfdff]"
          >
            <span className="size-1.5 rounded-full bg-[#11ff99] shadow-[0_0_12px_rgba(34,255,153,0.6)]" />
            Documentation for Axon 4.3.2
            <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="font-display text-balance text-[clamp(2.9rem,7.5vw,6.3rem)] leading-[0.98] tracking-[-0.03em] text-[#fcfdff]">
            Everything about Axon.
            <span className="relative mt-1 block h-[1.06em] overflow-hidden text-[#a1a4a5]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={`${index}-${message}`}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: "55%", filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, y: "-45%", filter: "blur(8px)" }
                  }
                  transition={{ duration: 0.9, ease: ENTER_EASE }}
                  className="absolute inset-x-0 top-0 block whitespace-nowrap"
                >
                  {message}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p className="font-marketing mx-auto mt-8 max-w-2xl text-balance text-lg leading-8 text-[#fcfdff]/[0.72]">
            Learn the editor, master its workspace tools, and extend your
            development environment — from your first project to a fully
            customized setup.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/docs"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#fcfdff] px-5 text-sm font-medium text-black transition hover:bg-[#f1f7fe]"
            >
              Get started <ArrowRight className="size-4" />
            </Link>
            <Link
              href="https://github.com/axon-editor/axon"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#101012] px-5 text-sm font-medium text-[#fcfdff] transition hover:border-white/25 hover:bg-[#161618]"
            >
              <GitBranch className="size-4" /> View on GitHub
            </Link>
          </div>
        </motion.div>

        <WorkspacePreview />
      </div>
    </section>
  );
}
