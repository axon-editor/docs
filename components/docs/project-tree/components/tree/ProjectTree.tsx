"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { collectFolderPaths, toggleSetValue } from "../../model/treeUtils";
import type { ProjectTreeProps } from "../../model/projectTreeTypes";
import { ProjectTreeNodeRow } from "./ProjectTreeNodeRow";

export function ProjectTree({ root, defaultOpenPaths = [] }: ProjectTreeProps) {
  const treeId = useId().replaceAll(":", "");
  const folderPaths = useMemo(() => collectFolderPaths(root), [root]);
  const [openFolders, setOpenFolders] = useState(() => new Set(defaultOpenPaths));
  const [openFiles, setOpenFiles] = useState(() => new Set<string>());

  const toggleFolder = (path: string) => {
    setOpenFolders((current) => toggleSetValue(current, path));
  };

  const toggleFile = (path: string) => {
    setOpenFiles((current) => toggleSetValue(current, path));
  };

  return (
    <section
      className="project-tree docs-motion-item not-prose"
      aria-label="Axon project structure"
    >
      <header className="project-tree-header">
        <div>
          <span className="project-tree-eyebrow">Repository explorer</span>
          <p>Select a folder to expand it or a file to inspect its role.</p>
        </div>
        <div className="project-tree-actions">
          <button
            type="button"
            onClick={() => setOpenFolders(new Set(folderPaths))}
          >
            <Plus className="size-3.5" /> Expand all
          </button>
          <button type="button" onClick={() => setOpenFolders(new Set())}>
            <Minus className="size-3.5" /> Collapse all
          </button>
        </div>
      </header>

      <div className="project-tree-viewport" role="tree">
        <ProjectTreeNodeRow
          node={root}
          path={root.name}
          depth={0}
          treeId={treeId}
          openFolders={openFolders}
          openFiles={openFiles}
          toggleFolder={toggleFolder}
          toggleFile={toggleFile}
        />
      </div>
    </section>
  );
}
