"use client";

import Image from "next/image";
import Link from "next/link";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import { useDocsLayout } from "fumadocs-ui/layouts/docs";
import {
  useSidebar,
  type SidebarProps,
} from "fumadocs-ui/layouts/docs/slots/sidebar";
import { X } from "lucide-react";
import { SidebarNode } from "./nav/components/SidebarNode";
import { useDrawerScrollLock } from "./state/useDrawerScrollLock";

export function AxonDocsSidebar({ banner, footer }: SidebarProps) {
  const { root } = useTreeContext();
  const { open, setOpen } = useSidebar();
  const { slots } = useDocsLayout();

  useDrawerScrollLock(open);

  const content = (
    <>
      <div className="axon-sidebar-brand">
        <div aria-hidden="true" className="axon-sidebar-brand-glow" />
        <Link href="/docs" className="axon-sidebar-logo" onClick={() => setOpen(false)}>
          <span className="axon-sidebar-logo-mark">
            <Image src="/media/icons/axon.png" alt="" width={30} height={30} />
          </span>
          <span className="axon-sidebar-logo-text">
            <span className="axon-sidebar-logo-title">
              <strong>Axon</strong>
              <span className="axon-sidebar-version">v4.3.2</span>
            </span>
            <small>Documentation</small>
          </span>
        </Link>
        <button
          type="button"
          className="axon-sidebar-mobile-close"
          aria-label="Close documentation navigation"
          onClick={() => setOpen(false)}
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="axon-sidebar-search">
        {slots.searchTrigger ? <slots.searchTrigger.full hideIfDisabled /> : null}
      </div>

      {banner}

      <nav className="axon-sidebar-nav" aria-label="Documentation navigation">
        <div className="axon-sidebar-nav-head">
          <p className="axon-sidebar-nav-label">Browse documentation</p>
          <span className="axon-sidebar-nav-meta">Axon 4.3.2</span>
        </div>
        {root.children.map((node) => (
          <SidebarNode
            key={node.$id ?? String(node.name)}
            node={node}
            close={() => setOpen(false)}
          />
        ))}
      </nav>

      {footer}
    </>
  );

  return (
    <>
      <aside id="nd-sidebar" className="axon-sidebar-desktop">
        {content}
      </aside>

      <button
        type="button"
        aria-label="Close documentation navigation"
        className="axon-sidebar-overlay"
        data-open={open}
        onClick={() => setOpen(false)}
      />
      <aside id="nd-sidebar-mobile" className="axon-sidebar-mobile" data-open={open}>
        {content}
      </aside>
    </>
  );
}
