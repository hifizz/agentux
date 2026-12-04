import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { fallbackChain } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: fallbackChain.name, description: fallbackChain.description };

export default function FallbackChainPage() {
  return <ExamplePage item={fallbackChain}><Demo /></ExamplePage>;
}
