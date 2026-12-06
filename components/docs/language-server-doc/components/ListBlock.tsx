import type { LucideIcon } from "lucide-react";

export function ListBlock({
  icon: Icon,
  title,
  items,
}: {
  icon: LucideIcon;
  title: string;
  items: string[];
}) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-base font-medium text-[#fcfdff]">
        <Icon className="size-5 text-[#fcfdff]/[0.7]" />
        {title}
      </h2>
      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item}
            className="rounded-lg border border-white/[0.06] bg-[#06060a] p-4 text-sm leading-6 text-[#fcfdff]/[0.86]"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
