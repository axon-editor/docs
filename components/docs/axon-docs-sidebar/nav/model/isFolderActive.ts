import type * as PageTree from "fumadocs-core/page-tree";

export function isFolderActive(node: PageTree.Folder, pathname: string): boolean {
  if (node.index?.url === pathname) return true;
  return node.children.some((child) => {
    if (child.type === "page") return child.url === pathname;
    if (child.type === "folder") return isFolderActive(child, pathname);
    return false;
  });
}
