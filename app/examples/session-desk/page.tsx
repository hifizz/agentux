import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { sessionDesk } from "@/lib/components";
import SessionDesk from "./demo";

export const metadata: Metadata = { title: sessionDesk.name, description: sessionDesk.description };

export default function SessionDeskPage() {
  return <ExamplePage item={sessionDesk}><SessionDesk/></ExamplePage>;
}
