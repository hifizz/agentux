import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { upgradeGate } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: upgradeGate.name, description: upgradeGate.description };

export default function UpgradeGatePage() {
  return (
    <ExamplePage item={upgradeGate} note="Free plan gates the composer; Max plan unlocks it">
      <Demo />
    </ExamplePage>
  );
}
