import type { LucideIcon } from "lucide-react";

export function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.14] bg-[#06060a] p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#888e90]">
        <Icon className="size-4" />
        {label}
      </div>
      <p className="m-0 text-sm leading-6 text-[#fcfdff]/[0.86]">{value}</p>
    </div>
  );
}
