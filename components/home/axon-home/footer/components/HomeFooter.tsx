import Image from "next/image";
import Link from "next/link";
import { FooterColumn } from "./FooterColumn";
import { FOOTER_COLUMNS } from "../model/footerColumns";

export function HomeFooter() {
  return (
    <footer className="border-t border-white/[0.06] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-[#fcfdff]">
              <Image
                src="/media/icons/axon.png"
                alt=""
                width={24}
                height={24}
                className="rounded-md ring-1 ring-white/15"
              />
              <span className="font-medium">Axon</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#888e90]">
              Documentation for the workspace-aware desktop code editor.
            </p>
          </div>
          {FOOTER_COLUMNS.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.04] pt-6 text-xs text-[#888e90] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Axon Editor Group. All rights reserved.</span>
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#11ff99]" />
            All systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}
