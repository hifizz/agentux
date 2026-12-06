import type { Metadata } from "next";
import Reader from "../../reader/reader";
import { lead, story } from "../../reader/guide";

export const metadata: Metadata = { title: story.title, description: lead };

export default function GuidePage() {
  return <div className="h-full overflow-hidden rounded-2xl"><Reader/></div>;
}
