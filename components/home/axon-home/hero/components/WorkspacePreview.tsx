"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const TRAFFIC_LIGHTS = ["#ff2047", "#ffc53d", "#11ff99"] as const;
const ENTER_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The hero screenshot is framed as a Resend code window: a deep surface, a
 * hairline border, and the only place the three semantic colours appear
 * together as solid dots. The frame lifts and tilts slightly on hover so the
 * centrepiece feels interactive without a heavy 3D effect.
 */
export function WorkspacePreview() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-16 -top-10 bottom-10 -z-10"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(0,117,255,0.16) 0%, transparent 70%)",
        }}
      />
      <div className="absolute -top-3 right-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#0a0a0c] px-3 py-1 text-[11px] text-[#a1a4a5]">
        <span className="size-1.5 rounded-full bg-[#11ff99]" />
        Workspace attached
      </div>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: ENTER_EASE }}
        whileHover={
          reduceMotion ? undefined : { y: -4, rotateX: 0.8, rotateY: -0.8 }
        }
        style={{ transformPerspective: 1400 }}
        className="rs-app-frame relative overflow-hidden rounded-xl border border-white/[0.14] bg-[#06060a] p-1.5"
      >
        <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.06] px-3">
          {TRAFFIC_LIGHTS.map((color) => (
            <span
              key={color}
              className="size-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="font-code ml-auto text-[10px] tracking-[0.18em] text-[#888e90]">
            AXON / WORKSPACE
          </span>
        </div>
        <Image
          src="/media/screenshots/captures/axon-capture-42.png"
          alt="The Axon editor showing a development workspace"
          width={1920}
          height={1080}
          priority
          className="h-auto w-full rounded-b-lg"
        />
      </motion.div>
    </div>
  );
}
