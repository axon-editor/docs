export function FileBadge({ name }: { name: string }) {
  const extension = name.includes(".")
    ? name.split(".").pop()?.toUpperCase()
    : "FILE";
  const label =
    extension === "JSON" ? "{}" : extension === "MD" ? "MD" : extension?.slice(0, 3);

  return (
    <span
      className="project-tree-file-badge"
      data-extension={extension?.toLowerCase()}
    >
      <span>{label}</span>
    </span>
  );
}
