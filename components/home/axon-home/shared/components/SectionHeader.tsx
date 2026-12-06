export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#888e90]">
        {eyebrow}
      </p>
      <h2 className="font-display mt-4 text-balance text-3xl leading-[1.05] tracking-[-0.025em] text-[#fcfdff] sm:text-4xl">
        {title}
      </h2>
      <p className="font-marketing mt-4 text-base leading-7 text-[#fcfdff]/[0.72]">
        {description}
      </p>
    </div>
  );
}
