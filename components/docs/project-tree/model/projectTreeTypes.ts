export type ProjectFile = {
  type: "file";
  name: string;
  description: string;
};

export type ProjectFolder = {
  type: "folder";
  name: string;
  description: string;
  children: ProjectTreeNode[];
};

export type ProjectTreeNode = ProjectFile | ProjectFolder;

export type ProjectTreeProps = {
  root: ProjectFolder;
  defaultOpenPaths?: string[];
};
