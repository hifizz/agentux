"use client";

import Stage from "@/components/examples/Stage";
import { ShadowExpand } from "../_message/shadow-expand";

const PROMPT = `The project needs a primary Project Agent that can discuss requirements with me, call research agents for market and technical analysis, and act like a CTO when it is time to break the work into a prototype plan.

1. Core behavior: discuss the product goal, ask missing questions, research the market and architecture, then turn the result into a small set of implementation tasks.

2. Integration and automation: remember the services I have approved, such as GitHub and my Bangkok VPS, and use those connections when it is time to publish or deploy.

Keep the first version simple. It only needs to sign in on this machine, use GitHub and the VPS, and finish a Docker deployment without making the setup feel like a large platform.`;

export default function Demo() {
  return (
    <Stage status="Press the chevron to open the full prompt. Short content does not show the control.">
      <div className="flex w-full flex-col gap-4">
        <div className="rounded-[24px] bg-ch-sunken px-5 py-4 text-[15px] leading-7 text-ch-ink">
          <ShadowExpand collapsedHeight={220}>
            <div className="whitespace-pre-wrap">{PROMPT}</div>
          </ShadowExpand>
        </div>
        <div className="rounded-ch-card bg-ch-sunken px-4 py-3 text-ch-body text-ch-ink">
          <ShadowExpand>Short messages stay fully visible.</ShadowExpand>
        </div>
      </div>
    </Stage>
  );
}
