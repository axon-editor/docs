import Link from "next/link";
import { REFERENCE_LINKS } from "../model/referenceLinks";

export function ReferenceSection() {
  return (
    <section className="border-t border-white/[0.06] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#888e90]">
          Reference &amp; resources
        </p>
        <div className="grid border-l border-t border-white/[0.06] sm:grid-cols-2 lg:grid-cols-5">
          {REFERENCE_LINKS.map(({ title, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-3 border-b border-r border-white/[0.06] p-4 text-sm text-[#a1a4a5] transition hover:bg-[#0a0a0c] hover:text-[#fcfdff]"
            >
              <Icon className="size-4 text-[#464a4d] transition group-hover:text-[#fcfdff]" />
              {title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
