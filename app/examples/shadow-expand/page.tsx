import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { shadowExpand } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: shadowExpand.name, description: shadowExpand.description };

export default function ShadowExpandExample() {
  return (
    <ExamplePage item={shadowExpand}>
      <Demo />
    </ExamplePage>
  );
}
