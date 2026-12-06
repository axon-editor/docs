export function CommandTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="docs-motion-item not-prose my-8 overflow-hidden rounded-xl border border-white/[0.14] bg-[#0a0a0c]">
      {rows.map(([command, description]) => (
        <div
          key={command}
          className="grid gap-3 border-b border-white/[0.06] p-4 last:border-b-0 md:grid-cols-[16rem_1fr]"
        >
          <code className="font-code text-sm text-[#fcfdff]">{command}</code>
          <p className="m-0 text-sm leading-6 text-[#a1a4a5]">{description}</p>
        </div>
      ))}
    </div>
  );
}
