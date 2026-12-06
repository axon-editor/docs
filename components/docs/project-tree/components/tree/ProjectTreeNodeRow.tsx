import { ChevronDown, Folder, FolderOpen } from "lucide-react";
import type { CSSProperties } from "react";
import type { ProjectTreeNode } from "../../model/projectTreeTypes";
import { FileBadge } from "./FileBadge";

type ProjectTreeNodeRowProps = {
  node: ProjectTreeNode;
  path: string;
  depth: number;
  treeId: string;
  openFolders: Set<string>;
  openFiles: Set<string>;
  toggleFolder: (path: string) => void;
  toggleFile: (path: string) => void;
};

export function ProjectTreeNodeRow(props: ProjectTreeNodeRowProps) {
  const {
    node,
    path,
    depth,
    treeId,
    openFolders,
    openFiles,
    toggleFolder,
    toggleFile,
  } = props;
  const controlId = `${treeId}-${path.replaceAll(/[^a-zA-Z0-9_-]/g, "-")}`;

  if (node.type === "file") {
    const open = openFiles.has(path);
    return (
      <div
        className="project-tree-node project-tree-file"
        role="treeitem"
        aria-expanded={open}
        aria-selected={false}
        style={{ "--tree-depth": depth } as CSSProperties}
      >
        <button
          type="button"
          className="project-tree-row"
          aria-expanded={open}
          aria-controls={`${controlId}-details`}
          onClick={() => toggleFile(path)}
        >
          <ChevronDown className="project-tree-chevron size-3.5" />
          <FileBadge name={node.name} />
          <span className="project-tree-name">{node.name}</span>
          <span className="project-tree-summary">{node.description}</span>
        </button>
        <div
          id={`${controlId}-details`}
          className="project-tree-file-details"
          data-open={open}
        >
          <div>
            <code>{path}</code>
            <p>{node.description}</p>
          </div>
        </div>
      </div>
    );
  }

  const open = openFolders.has(path);
  return (
    <div
      className="project-tree-node project-tree-folder"
      role="treeitem"
      aria-expanded={open}
      aria-selected={false}
      style={{ "--tree-depth": depth } as CSSProperties}
    >
      <button
        type="button"
        className="project-tree-row"
        aria-expanded={open}
        aria-controls={`${controlId}-children`}
        onClick={() => toggleFolder(path)}
      >
        <ChevronDown className="project-tree-chevron size-3.5" />
        <span className="project-tree-folder-badge">
          {open ? (
            <FolderOpen className="project-tree-folder-icon size-4" />
          ) : (
            <Folder className="project-tree-folder-icon size-4" />
          )}
        </span>
        <span className="project-tree-name">{node.name}</span>
        <span className="project-tree-summary">{node.description}</span>
      </button>
      <div
        id={`${controlId}-children`}
        className="project-tree-children"
        data-open={open}
        role="group"
      >
        <div>
          {node.children.map((child) => {
            const childPath = `${path}/${child.name}`;
            return (
              <ProjectTreeNodeRow
                {...props}
                key={childPath}
                node={child}
                path={childPath}
                depth={depth + 1}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
