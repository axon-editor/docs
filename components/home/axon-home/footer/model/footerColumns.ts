export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/docs/features/editor" },
      { label: "Debugging", href: "/docs/features/debugging" },
      { label: "Zen mode", href: "/docs/features/zen" },
      { label: "Updates", href: "/docs/updates" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Customization", href: "/docs/customization/settings" },
      { label: "Keybindings", href: "/docs/customization/keybindings" },
      { label: "Language servers", href: "/docs/language-servers" },
      { label: "Build from source", href: "/docs/development/building" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GitHub", href: "https://github.com/axon-editor/axon" },
      { label: "Source", href: "https://github.com/axon-editor/docs" },
      { label: "Website", href: "https://axoneditor.com" },
    ],
  },
] as const;
