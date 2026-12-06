import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { fanOutGrid } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: fanOutGrid.name, description: fanOutGrid.description };

export default function FanOutGridPage() {
  return <ExamplePage item={fanOutGrid}><Demo /></ExamplePage>;
}
