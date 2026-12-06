import type { Metadata } from "next";
import Demo from "../examples/pixel-journal/demo";

export const metadata: Metadata = { title: "Pixel Journal" };

export default function JournalPage() {
  return <div className="h-dvh"><Demo/></div>;
}
