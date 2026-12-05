import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { promptHistory } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: promptHistory.name, description: promptHistory.description };

export default function Page() {
  return <ExamplePage item={promptHistory}><Demo /></ExamplePage>;
}
