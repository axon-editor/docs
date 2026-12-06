import { FileText, Keyboard, Package, Settings, Wrench } from "lucide-react";

export const REFERENCE_LINKS = [
  {
    title: "Customization",
    href: "/docs/customization/settings",
    icon: Settings,
  },
  { title: "Extensions", href: "/docs/extensions", icon: Package },
  {
    title: "Keybindings",
    href: "/docs/customization/keybindings",
    icon: Keyboard,
  },
  {
    title: "Build from source",
    href: "/docs/development/building",
    icon: Wrench,
  },
  { title: "Release updates", href: "/docs/updates", icon: FileText },
] as const;
