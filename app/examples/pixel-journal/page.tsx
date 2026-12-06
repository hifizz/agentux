import type { Metadata } from "next";
import { pixelJournal } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: pixelJournal.name, description: pixelJournal.description };

export default function PixelJournalPage() {
  return <div className="h-full overflow-hidden rounded-2xl"><Demo/></div>;
}
