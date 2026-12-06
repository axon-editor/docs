"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as PageTree from "fumadocs-core/page-tree";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const ACTIVE_PILL_SPRING = { type: "spring", stiffness: 420, damping: 42 } as const;

export function SidebarPage({
  node,
  close,
}: {
  node: PageTree.Item;
  close: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === node.url;

  return (
    <Link
      href={node.url}
      className="axon-sidebar-page"
      data-active={active}
      onClick={close}
      target={node.external ? "_blank" : undefined}
      rel={node.external ? "noreferrer noopener" : undefined}
    >
      {active ? (
        <motion.span
          layoutId="axon-sidebar-active-pill"
          className="axon-sidebar-active-pill"
          transition={ACTIVE_PILL_SPRING}
        />
      ) : null}
      {node.icon ? <span className="axon-sidebar-page-icon">{node.icon}</span> : null}
      <span>{node.name}</span>
      {node.external ? <ExternalLink className="ml-auto size-3" /> : null}
    </Link>
  );
}
