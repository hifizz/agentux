import type { Metadata } from "next";
import localFont from "next/font/local";
import { loadDocuments } from "./load-documents";
import ExamplePage from "@/components/examples/ExamplePage";
import { documentMarkdown } from "@/lib/components";
import Demo from "./demo";

const openSISerif = localFont({
  src: [
    { path: "./fonts/Serif/OpenSI Serif - Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Serif/OpenSI Serif - Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/Serif/OpenSI Serif - Semibold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--dm-opensi-serif",
  fallback: ["Songti SC", "Noto Serif CJK SC", "SimSun", "serif"],
  adjustFontFallback: false,
  preload: false,
});

const openSIMono = localFont({
  src: [
    { path: "./fonts/Mono/OpenSI Mono - Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Mono/OpenSI Mono - Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--dm-opensi-mono",
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
  preload: false,
});

export const metadata: Metadata = { title: documentMarkdown.name, description: documentMarkdown.description };

export default function DocumentMarkdownPage() {
  return <ExamplePage item={documentMarkdown}><Demo documents={loadDocuments()} fontClassName={`${openSISerif.variable} ${openSIMono.variable}`} /></ExamplePage>;
}
