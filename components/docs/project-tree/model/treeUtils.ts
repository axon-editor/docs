import type { ProjectFolder } from "./projectTreeTypes";

export function collectFolderPaths(root: ProjectFolder): string[] {
  const paths: string[] = [];
  const visit = (folder: ProjectFolder, path: string) => {
    paths.push(path);
    for (const child of folder.children) {
      if (child.type === "folder") visit(child, `${path}/${child.name}`);
    }
  };
  visit(root, root.name);
  return paths;
}

export function toggleSetValue(current: Set<string>, value: string): Set<string> {
  const next = new Set(current);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}
