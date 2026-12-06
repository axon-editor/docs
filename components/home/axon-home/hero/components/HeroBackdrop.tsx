const GRID_MASK =
  "radial-gradient(ellipse 70% 60% at 50% 0%, #000 0%, transparent 75%)";

/**
 * Atmospheric hero backdrop. The grid and the drifting aurora blobs are pure
 * CSS so the effect is present on first paint, before any client bundle runs.
 */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[54rem] overflow-hidden"
    >
      <div
        className="rs-aurora rs-aurora--blue left-1/2 top-[-24rem] h-[52rem] w-[70rem] -translate-x-1/2"
      />
      <div className="rs-aurora rs-aurora--green right-[6%] top-[-6rem] h-[30rem] w-[30rem]" />
      <div className="rs-aurora rs-aurora--orange left-[4%] top-[6rem] h-[26rem] w-[26rem]" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: GRID_MASK,
          WebkitMaskImage: GRID_MASK,
        }}
      />
    </div>
  );
}
