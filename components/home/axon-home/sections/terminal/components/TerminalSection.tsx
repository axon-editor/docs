"use client";

import { Check, Terminal } from "lucide-react";
import { CommandLine } from "../../../shared/components/CommandLine";

const TRAFFIC_LIGHTS = ["#ff2047", "#ffc53d", "#11ff99"] as const;
const BENEFITS = [
  "Workspace-aware from the first command",
  "Integrated Git, terminal, and language tooling",
  "Local agent sessions that understand the project",
] as const;

export function TerminalSection() {
  return (
    <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-xl border border-white/[0.14] bg-[#0a0a0c] lg:grid-cols-2">
        <div className="p-8 sm:p-10 lg:p-12">
          <div className="mb-7 flex size-11 items-center justify-center rounded-lg border border-white/[0.14] bg-[#101012] text-[#fcfdff]">
            <Terminal className="size-5" />
          </div>
          <h2 className="font-display text-3xl leading-[1.05] tracking-[-0.025em] text-[#fcfdff] sm:text-4xl">
            The shortest path to productive.
          </h2>
          <p className="font-marketing mt-4 max-w-lg text-base leading-7 text-[#fcfdff]/[0.72]">
            Open the current directory, keep your tools scoped to the workspace,
            and let Axon carry project context across the editor.
          </p>
          <div className="mt-8 space-y-3 text-sm text-[#fcfdff]/[0.86]">
            {BENEFITS.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <Check className="size-4 text-[#11ff99]" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-white/[0.06] bg-[#06060a] p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
          <div className="overflow-hidden rounded-lg border border-white/[0.14] bg-[#06060a]">
            <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
              {TRAFFIC_LIGHTS.map((color) => (
                <span
                  key={color}
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
              ))}
              <span className="font-code ml-auto text-[10px] tracking-[0.16em] text-[#888e90]">
                TERMINAL
              </span>
            </div>
            <div className="space-y-5 p-5">
              <CommandLine
                command="axon ."
                result="Opening workspace in Axon…"
                delay={0}
              />
              <CommandLine
                command="axon"
                result="Agent ready · workspace attached"
                delay={0.12}
              />
              <CommandLine
                command="axon commit"
                result="Drafting from staged changes…"
                delay={0.24}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
