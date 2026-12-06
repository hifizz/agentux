import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { handoffRelay } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: handoffRelay.name, description: handoffRelay.description };

export default function HandoffRelayPage() {
  return <ExamplePage item={handoffRelay}><Demo /></ExamplePage>;
}
