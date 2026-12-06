import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { dailyBriefing } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = {
  title: dailyBriefing.name,
  description: dailyBriefing.description,
};

export default function DailyBriefingPage() {
  return (
    <ExamplePage item={dailyBriefing}>
      <Demo />
    </ExamplePage>
  );
}
