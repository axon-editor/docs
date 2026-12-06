export function StepList({ steps }: { steps: string[] }) {
  return (
    <div className="docs-motion-item not-prose my-8 overflow-hidden rounded-xl border border-white/[0.14] bg-[#0a0a0c]">
      {steps.map((step, index) => (
        <div
          key={step}
          className="grid gap-4 border-b border-white/[0.06] p-4 last:border-b-0 md:grid-cols-[4rem_1fr]"
        >
          <span className="font-code text-sm text-[#888e90]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="m-0 leading-7 text-[#fcfdff]/[0.86]">{step}</p>
        </div>
      ))}
    </div>
  );
}
