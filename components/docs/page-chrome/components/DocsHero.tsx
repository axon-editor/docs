import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function DocsHero({
  section,
  title,
  description,
  readingMinutes,
  children,
}: {
  section: string;
  title: string;
  description?: string;
  readingMinutes: number;
  children?: ReactNode;
}) {
  return (
    <header className="docs-hero">
      <div aria-hidden="true" className="docs-hero-glow" />
      <div aria-hidden="true" className="docs-hero-grid" />
      <div className="docs-hero-breadcrumb">
        <span className="docs-hero-dot" />
        <span className="capitalize">{section}</span>
        <ChevronRight className="size-3 text-[#464a4d]" />
        <span className="text-[#fcfdff]/[0.86]">{title}</span>
      </div>
      <h1 className="docs-hero-title">{title}</h1>
      {description ? (
        <p className="docs-hero-description">{description}</p>
      ) : null}
      <div className="docs-hero-meta">
        <span className="docs-hero-meta-item">{readingMinutes} min read</span>
        <span className="docs-hero-meta-item">Axon 4.3.2</span>
        <span className="docs-hero-meta-item">
          <span className="docs-hero-dot" />
          Maintained
        </span>
        <div className="ml-auto flex flex-row items-center gap-2">
          {children}
        </div>
      </div>
    </header>
  );
}
