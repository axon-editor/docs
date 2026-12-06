export function QuoteSection() {
  return (
    <section className="relative border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem]"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(255,89,0,0.12) 0%, transparent 72%)",
        }}
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#888e90]">
          One workspace, one context
        </p>
        <blockquote className="font-display mt-8 text-balance text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.08] tracking-[-0.025em] text-[#fcfdff]">
          “Axon keeps the editor, terminal, Git, debugging, and the agent
          looking at the same project — so the tool disappears and the work
          takes over.”
        </blockquote>
        <p className="mt-6 text-sm text-[#888e90]">
          The design goal behind every surface in Axon.
        </p>
      </div>
    </section>
  );
}
