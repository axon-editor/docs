import type * as PageTree from "fumadocs-core/page-tree";

export function getNodeKey(node: PageTree.Node): string {
  if (node.type === "page") return node.url;
  return String(node.name);
}
