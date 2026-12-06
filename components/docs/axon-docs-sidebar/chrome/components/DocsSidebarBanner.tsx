import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function DocsSidebarBanner() {
  return (
    <Link href="/docs/getting-started" className="axon-sidebar-start">
      <span className="axon-sidebar-start-icon">
        <Sparkles className="size-3.5" />
      </span>
      <span className="axon-sidebar-start-text">
        <small>New to Axon?</small>
        <strong>Set up in minutes</strong>
      </span>
      <ArrowRight className="axon-sidebar-start-arrow size-4" />
    </Link>
  );
}
