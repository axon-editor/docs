import { MarqueeGroup } from "./MarqueeGroup";

export function CapabilityMarquee() {
  return (
    <section className="border-y border-white/[0.06] py-5">
      <div className="rs-marquee">
        <div className="rs-marquee-track">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </section>
  );
}
