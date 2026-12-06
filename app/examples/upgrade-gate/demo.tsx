"use client";

import { useState } from "react";
import Stage from "@/components/examples/Stage";
import { PromptInput, SendButton } from "../prompt-composer/composer";
import { UpgradeGate } from "../_upgrade-gate/upgrade-gate";

export default function Demo() {
  const [gated, setGated] = useState(true);
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const canSend = text.trim().length > 0 && !gated;
  return (
    <Stage
      align="center"
      status={gated ? "Upgrade to use this agent" : sent ? `Sent: ${sent}` : "Agent unlocked, type and press Enter"}
      actions={[
        { label: "Free plan", pressed: gated, onClick: () => setGated(true) },
        { label: "Max plan", pressed: !gated, onClick: () => setGated(false) },
      ]}
    >
      <PromptInput
        className="overflow-hidden"
        value={text}
        onChange={setText}
        disabled={gated}
        placeholder="Message Workflow Importer…"
        onEnter={() => {
          if (!canSend) return;
          setSent(text.trim());
          setText("");
        }}
        header={
          <UpgradeGate
            gated={gated}
            title="Upgrade to use Workflow Importer"
            detail="Switch to Max, Teams or Enterprise to chat with Workflow Importer."
            action="Explore plans"
            onAction={() => setGated(false)}
            className="-mx-2 -mt-2 mb-0.5"
          />
        }
        end={<SendButton canSend={canSend} onSend={() => { setSent(text.trim()); setText(""); }} disabledLabel={gated ? "Upgrade to chat" : "Message is empty"} />}
      />
    </Stage>
  );
}
