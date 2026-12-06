import fs from "node:fs/promises";
import path from "node:path";

const WORDS_PER_MINUTE = 220;
const CONTENT_ROOT = path.join(process.cwd(), "content", "docs");
const FRONTMATTER = /^---[\s\S]*?---/;

export function estimateReadingMinutes(content: string | undefined): number {
  if (!content) return 1;

  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * The page data does not expose the processed Markdown string, so reading time
 * is measured from the source file on the server. Pages are statically
 * generated, so this read stays on the build path rather than per request.
 */
export async function estimateReadingMinutesFromFile(
  relativePath: string,
): Promise<number> {
  try {
    const raw = await fs.readFile(path.join(CONTENT_ROOT, relativePath), "utf-8");
    return estimateReadingMinutes(raw.replace(FRONTMATTER, ""));
  } catch {
    return 1;
  }
}
