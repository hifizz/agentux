import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { resourceAtlas } from "@/lib/components";
import ResourceAtlas from "./demo";

export const metadata: Metadata = { title: resourceAtlas.name, description: resourceAtlas.description };

export default function ResourceAtlasPage() {
  return <ExamplePage item={resourceAtlas}><ResourceAtlas/></ExamplePage>;
}
