import Link from "next/link";
import { SquarePen, ThumbsDown, ThumbsUp } from "lucide-react";

export function DocsPageFooter({ editUrl }: { editUrl: string }) {
  return (
    <footer className="docs-page-footer mt-20 border-t pt-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={editUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0a0a0c] px-3 py-2 text-sm font-medium text-[#a1a4a5] transition hover:border-white/25 hover:bg-[#101012] hover:text-[#fcfdff]"
        >
          <SquarePen className="size-4" />
          Edit this page
        </Link>

        <div className="flex items-center gap-3 text-sm text-[#a1a4a5]">
          <span>Was this page helpful?</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] bg-[#0a0a0c] px-3 py-2 text-sm font-medium text-[#a1a4a5] transition hover:border-white/25 hover:bg-[#101012] hover:text-[#fcfdff]"
            >
              <ThumbsUp className="size-4" />
              Yes
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] bg-[#0a0a0c] px-3 py-2 text-sm font-medium text-[#a1a4a5] transition hover:border-white/25 hover:bg-[#101012] hover:text-[#fcfdff]"
            >
              <ThumbsDown className="size-4" />
              No
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
