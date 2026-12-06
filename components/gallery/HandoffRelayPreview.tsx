import { Fragment } from "react";
import "@/app/examples/handoff-relay/relay.css";
import { Pixels } from "@/app/examples/handoff-relay/marks";
import { agents } from "@/app/examples/handoff-relay/run";

export function HandoffRelayPreview() {
  return <div aria-hidden="true" className="w-[86%] max-w-80 rounded-xl border border-foreground/10 bg-card p-4 shadow-sm">
    <div className="mb-5 flex justify-between text-xs font-medium">Handoff Relay <span className="font-normal text-muted-foreground">5.1s</span></div>
    <div className="flex items-center">{agents.map((agent, i) => <Fragment key={agent.name}>
      {i > 0 && <i className={i < 3 ? "h-px flex-1 bg-sky-400" : "h-px flex-1 bg-border"} />}
      <span className="grid size-8 place-items-center rounded-lg border border-foreground/10" style={{ color: ["#3986e9", "#a651f0", "#f28a2e", "#5fc88a"][i] }}>
        <Pixels agent={i} />
      </span>
    </Fragment>)}</div>
    <p className="mt-4 text-xs text-muted-foreground">Researcher → Writer</p>
  </div>;
}
