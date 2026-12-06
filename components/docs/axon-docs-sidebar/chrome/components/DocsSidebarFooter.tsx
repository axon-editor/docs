import Link from "next/link";
import { ExternalLink, GitBranch } from "lucide-react";

export function DocsSidebarFooter() {
  return (
    <div className="axon-sidebar-footer">
      <div className="axon-sidebar-status">
        <span className="axon-sidebar-status-dot" />
        <span>Synced to Axon</span>
        <span className="axon-sidebar-status-version">4.3.2</span>
      </div>
      <div className="axon-sidebar-footer-links">
        <Link href="https://axoneditor.com">
          <ExternalLink className="size-3.5" /> Product
        </Link>
        <Link href="https://github.com/axon-editor/axon">
          <GitBranch className="size-3.5" /> GitHub
        </Link>
      </div>
    </div>
  );
}
