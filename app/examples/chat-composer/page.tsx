import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { chatComposer } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: chatComposer.name, description: chatComposer.description };

export default function ChatComposerPage() {
  return (
    <ExamplePage item={chatComposer} note="Type a prompt and press Enter to send">
      <Demo />
    </ExamplePage>
  );
}
