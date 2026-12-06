"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as PageTree from "fumadocs-core/page-tree";
import { ChevronDown } from "lucide-react";
import { Fragment, useState, type ReactNode } from "react";
import { getNodeKey } from "../model/getNodeKey";
import { isFolderActive } from "../model/isFolderActive";

export function SidebarFolder({
  node,
  close,
  renderNode,
}: {
  node: PageTree.Folder;
  close: () => void;
  renderNode: (node: PageTree.Node) => ReactNode;
}) {
  const pathname = usePathname();
  const folderActive = isFolderActive(node, pathname);
  const [userExpanded, setUserExpanded] = useState(node.defaultOpen === true);
  const expanded = folderActive || userExpanded;

  const title = (
    <>
      <span className="axon-sidebar-group-icon">{node.icon}</span>
      <span>{node.name}</span>
      <span className="axon-sidebar-group-count">{node.children.length}</span>
    </>
  );

  return (
    <section className="axon-sidebar-group" data-active={folderActive}>
      <div className="axon-sidebar-group-heading">
        {node.index ? (
          <Link href={node.index.url} onClick={close} className="axon-sidebar-group-title">
            {title}
          </Link>
        ) : (
          <button
            type="button"
            className="axon-sidebar-group-title"
            onClick={() => setUserExpanded((current) => !current)}
          >
            {title}
          </button>
        )}
        <button
          type="button"
          className="axon-sidebar-group-toggle"
          aria-label={`${expanded ? "Collapse" : "Expand"} ${String(node.name)}`}
          aria-expanded={expanded}
          onClick={() => setUserExpanded((current) => !current)}
        >
          <ChevronDown className="size-3.5" />
        </button>
      </div>
      <div className="axon-sidebar-group-content" data-open={expanded}>
        <div>
          {node.children.map((child) => (
            <Fragment key={getNodeKey(child)}>{renderNode(child)}</Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
