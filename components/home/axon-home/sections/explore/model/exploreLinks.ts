import {
  Bot,
  Braces,
  Bug,
  Code2,
  GitBranch,
  Package,
  PanelsTopLeft,
  Search,
  Terminal,
} from "lucide-react";
import type { DocLink } from "../../../shared/model/docLink";

export const EXPLORE_LINKS: DocLink[] = [
  {
    title: "Editor",
    description:
      "Tabs, split panes, previews, navigation history, and workspace-native editing.",
    href: "/docs/features/editor",
    icon: Code2,
  },
  {
    title: "Axon Agent",
    description:
      "A local, project-aware assistant that reads Problems, searches files, and runs tools.",
    href: "/docs/features/axon-agent",
    icon: Bot,
  },
  {
    title: "Debugging",
    description:
      "Native DAP sessions for Node, Go, Python, C/C++, and Rust with breakpoints and watches.",
    href: "/docs/features/debugging",
    icon: Bug,
  },
  {
    title: "Zen mode",
    description:
      "A focused single-surface layout with keyboard chords, glass, and a floating workbench.",
    href: "/docs/features/zen",
    icon: PanelsTopLeft,
  },
  {
    title: "Terminal",
    description:
      "GPU-accelerated PTY tabs, command suggestions, replay, and the terminal agent.",
    href: "/docs/features/terminal",
    icon: Terminal,
  },
  {
    title: "Git",
    description:
      "Status, diffs, history, branches, Line Trace, and assisted commit messages.",
    href: "/docs/features/git",
    icon: GitBranch,
  },
  {
    title: "Search",
    description:
      "Ripgrep-backed workspace search with an explorer reveal path and cancellation.",
    href: "/docs/features/search",
    icon: Search,
  },
  {
    title: "Language servers",
    description:
      "TypeScript, Python, Go, Rust, Java, Tailwind, Docker, and a managed catalog.",
    href: "/docs/language-servers",
    icon: Braces,
  },
  {
    title: "Extensions",
    description:
      "Four extension layers, a hosted registry, contributed themes, and webviews.",
    href: "/docs/customization/extensions",
    icon: Package,
  },
];
