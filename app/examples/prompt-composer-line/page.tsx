import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { promptComposerLine } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: promptComposerLine.name, description: promptComposerLine.description };

export default function PromptComposerLinePage() {
  return (
    <ExamplePage item={promptComposerLine} note="Type a message and press Enter to send">
      <Demo />
    </ExamplePage>
  );
}
