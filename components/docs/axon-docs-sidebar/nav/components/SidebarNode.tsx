import type * as PageTree from "fumadocs-core/page-tree";
import { SidebarFolder } from "./SidebarFolder";
import { SidebarPage } from "./SidebarPage";

export function SidebarNode({
  node,
  close,
}: {
  node: PageTree.Node;
  close: () => void;
}) {
  if (node.type === "separator") {
    return <p className="axon-sidebar-separator">{node.name}</p>;
  }

  if (node.type === "folder") {
    return (
      <SidebarFolder
        node={node}
        close={close}
        renderNode={(child) => <SidebarNode node={child} close={close} />}
      />
    );
  }

  return <SidebarPage node={node} close={close} />;
}
