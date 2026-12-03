import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { smoothStreaming } from "@/lib/components";
import { loadDocuments } from "../document-markdown/load-documents";
import Demo from "./demo";

export const metadata: Metadata = { title: smoothStreaming.name, description: smoothStreaming.description };

export default function SmoothStreaming() {
  return (
    <ExamplePage item={smoothStreaming}>
      <Demo documents={loadDocuments()} />
    </ExamplePage>
  );
}
