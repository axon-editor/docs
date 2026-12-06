import {
  Bot,
  Braces,
  Code2,
  GitBranch,
  Keyboard,
  MonitorCog,
  Package,
  PanelTop,
  Search,
  Settings,
  Sparkles,
  SplitSquareHorizontal,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const CARD_ICON_MAP = {
  agent: Bot,
  editor: Code2,
  git: GitBranch,
  search: Search,
  split: SplitSquareHorizontal,
  terminal: Terminal,
  settings: Settings,
  themes: Sparkles,
  keys: Keyboard,
  extensions: Package,
  lsp: Braces,
  build: Wrench,
  updates: MonitorCog,
  panel: PanelTop,
} satisfies Record<string, LucideIcon>;

export type CardIconKey = keyof typeof CARD_ICON_MAP;

export type CardItem = {
  title: string;
  description: string;
  href: string;
  icon?: CardIconKey;
};
