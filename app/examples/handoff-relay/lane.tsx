import { useRef, useState, type KeyboardEvent } from "react";
import { Popover } from "@base-ui/react/popover";
import { CornerDownRight, X } from "lucide-react";
import { Pixels, ToolTile } from "./marks";
import { agents, duration, events, frame, money, seconds } from "./run";

type Snapshot = ReturnType<typeof frame>;
type Phase = "Waiting" | "Working" | "Done";
const transfers = events.filter(e => e.kind === "handoff");

function Details({ index, phase, now, state, jump }: { index: number; phase: Phase; now: number; state: Snapshot; jump: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  const agent = agents[index];
  const arrived = transfers.find(e => e.to === index);
  const sent = transfers.find(e => e.agent === index);
  const start = arrived?.at ?? 0;
  const own = state.log.filter(e => e.agent === index);
  const steps = own.filter(e => e.kind === "step");
  const tools = [...new Set(steps.flatMap(e => e.tool ? [e.tool] : []))];
  const held = Math.max(0, Math.min(now, sent?.at ?? duration) - start);
  return <Popover.Portal><Popover.Positioner side="bottom" align="center" sideOffset={8} className="hr-positioner">
    <Popover.Popup className="hr-theme hr-detail" data-agent={index} aria-label={agent.name} initialFocus={close}>
      <div className="hr-detail-top"><b className="hr-badge" data-phase={phase}>{phase}</b><span>Agent {index + 1} of {agents.length}</span><Popover.Close ref={close} className="hr-close" aria-label="Close"><X size={14} /></Popover.Close></div>
      <div className="hr-identity"><span className="hr-detail-mark"><Pixels agent={index} /></span><div><strong>{agent.name}</strong><small>{agent.role} · {agent.model}</small></div><div className="hr-tools">{tools.map(tool => <ToolTile key={tool} tool={tool} />)}</div></div>
      {(arrived && arrived.at <= now || sent && sent.at <= now) && <div className="hr-route">{[arrived, sent].map((e, i) => e && e.at <= now && <div key={e.at}><span>{i ? "To" : "From"}</span><strong>{agents[i ? e.to : e.agent].name}</strong><small>{e.note}</small></div>)}</div>}
      <dl className="hr-stats"><div><dt>Held it</dt><dd>{phase === "Waiting" ? "–" : seconds(held)}</dd></div><div><dt>Steps</dt><dd>{steps.length || "–"}</dd></div><div><dt>Cost</dt><dd>{own.length ? money(own.reduce((sum, e) => sum + e.cost, 0)) : "–"}</dd></div></dl>
      <Popover.Close className="hr-jump" onClick={jump}><CornerDownRight size={14} />Jump to {seconds(start)}</Popover.Close>
    </Popover.Popup>
  </Popover.Positioner></Popover.Portal>;
}

export function Lane({ now, state, playing, open, onOpen, onSeek }: { now: number; state: Snapshot; playing: boolean; open: number | null; onOpen: (index: number | null) => void; onSeek: (at: number) => void }) {
  const [stop, setStop] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  function navigate(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const target = { Home: 0, End: agents.length - 1, ArrowLeft: Math.max(0, i - 1), ArrowRight: Math.min(agents.length - 1, i + 1) }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    track.current?.querySelectorAll<HTMLButtonElement>(".hr-agent")[target]?.focus();
  }
  return <div className="hr-lane"><div className="hr-track" ref={track} role="group" aria-label="Relay agents">
    {agents.map((agent, i) => {
      const phase: Phase = i > state.owner ? "Waiting" : i === state.owner && !state.done ? "Working" : "Done";
      const transfer = transfers.find(e => e.to === i);
      return <div className="hr-slot" key={agent.name} data-agent={i}>
        {i > 0 && <span aria-hidden className="hr-wire" data-on={now >= (transfer?.at ?? Infinity) || undefined} style={{ animationDelay: (i - 1) * 1300 + 900 + "ms" }}><i />{transfer && now >= transfer.at && <b className={now - transfer.at < 700 ? "hr-arrival" : "hr-echo"} key={now - transfer.at < 700 ? "arrival" : "echo"} />}</span>}
        <Popover.Root open={open === i} onOpenChange={show => onOpen(show ? i : null)}>
          <Popover.Trigger className="hr-agent" data-phase={phase} tabIndex={stop === i ? 0 : -1} onFocus={() => setStop(i)} onKeyDown={e => navigate(e, i)} aria-label={`${agent.name}, ${agent.role}, ${agent.model} – ${phase.toLowerCase()}`}>
            <span className="hr-tile"><Pixels agent={i} busy={playing && phase === "Working"} /></span><span className="hr-name">{agent.name}</span><small>{agent.role}</small>
          </Popover.Trigger>
          <Details index={i} phase={phase} now={now} state={state} jump={() => onSeek(transfer?.at ?? 0)} />
        </Popover.Root>
      </div>;
    })}
  </div></div>;
}
