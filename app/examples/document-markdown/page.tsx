import type { Metadata } from "next";
import localFont from "next/font/local";
import { loadDocuments } from "./load-documents";
import ExamplePage from "@/components/examples/ExamplePage";
import { documentMarkdown } from "@/lib/components";
import Demo from "./demo";

const sourceHanSans = localFont({
  src: "./fonts/SourceHanSans/SourceHanSansCN-VF.woff2",
  weight: "100 900",
  variable: "--dm-source-han",
  declarations: [{ prop: "unicode-range", value: "U+2E80-2FFF, U+3000-303F, U+31C0-31EF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF01-FF60, U+20000-323AF" }],
  adjustFontFallback: false,
  preload: false,
});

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
  return <ExamplePage item={documentMarkdown}><Demo documents={loadDocuments(true)} fontClassName={`${openSISerif.variable} ${openSIMono.variable} ${sourceHanSans.variable}`} /></ExamplePage>;
}
