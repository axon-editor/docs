import { MARQUEE_ITEMS } from "../model/marqueeItems";

export function MarqueeGroup() {
  return (
    <div className="rs-marquee-group">
      {MARQUEE_ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-2.5 text-sm text-[#888e90]"
        >
          <span className="size-1 rounded-full bg-[#3b9eff]" />
          {item}
        </span>
      ))}
    </div>
  );
}
