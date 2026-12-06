import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import { Geist_Mono, Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://axoneditor.com"),
  title: {
    default: "Axon Documentation",
    template: "%s | Axon Documentation",
  },
  description:
    "Documentation for Axon, the desktop code editor for workspace-aware development.",
  icons: {
    icon: "/brand/axon.png",
    shortcut: "/brand/axon.png",
    apple: "/brand/axon.png",
  },
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${interTight.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-black text-[#fcfdff] antialiased">
        <RootProvider theme={{ forcedTheme: "dark" }}>{children}</RootProvider>
      </body>
    </html>
  );
}
