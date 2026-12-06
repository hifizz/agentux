"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { Lane } from "./lane";
import { Pixels, ToolTile } from "./marks";
import { agents, duration, frame, money, seconds, task } from "./run";
import { useLogScroll } from "./use-log-scroll";
import "./relay.css";

export default function Demo() {
  const [clock, setClock] = useState({ from: 0, running: true });
  const [now, setNow] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const state = frame(now);
  const { list, following, setFollowing } = useLogScroll(state.log.length);
  const playing = clock.running && !state.done;
  const owner = agents[state.owner];
  function seek(at: number, running: boolean) {
    setNow(at);
    setClock({ from: at, running });
  }
  function jump(at: number, running: boolean) {
    setFollowing(true);
    seek(at, running);
  }
  useEffect(() => {
    if (!clock.running) return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const at = Math.min(duration, clock.from + performance.now() - start);
      setNow(at);
      if (at === duration) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [clock]);
  useEffect(() => {
    if (!state.done || open !== null || !following) return;
    const timer = window.setTimeout(() => seek(0, true), 4200);
    return () => clearTimeout(timer);
  }, [state.done, open, following]);
  return <div className="hr-stage"><section className="hr-theme hr-frame" aria-label="Handoff Relay" data-playing={playing}>
    <header className="hr-head"><div><strong>Handoff Relay</strong><small title={task}>{task}</small></div><div className="hr-total" aria-label="Elapsed time and cost"><span>{seconds(now)}</span><span>{money(state.cost)}</span></div></header>
    <Lane now={now} state={state} playing={playing} open={open} onOpen={setOpen} onSeek={at => jump(at, playing)} />
    <ol className="hr-log" ref={list} tabIndex={0} aria-label="Run activity">{state.log.map(e => <li key={e.at} data-agent={e.kind === "handoff" ? e.to : e.agent}>
      {e.kind === "step" && e.tool ? <ToolTile tool={e.tool} /> : <span className="hr-icon" data-neutral={e.kind === "step" || undefined}><Pixels agent={e.kind === "handoff" ? e.to : e.agent} /></span>}
      <span className="hr-message">{e.kind === "step" ? e.text : <>{e.kind === "approved" ? <b className="hr-badge" data-phase="Done">Approved</b> : <strong>{agents[e.agent].name}<ArrowRight size={12} aria-label="to" />{agents[e.to].name}</strong>} <small>{e.note}</small></>}</span>
      <time>{seconds(e.at)}</time>
    </li>)}</ol>
    <footer className="hr-foot"><div className="hr-status" key={state.done ? "end" : playing ? state.owner : "paused"} data-agent={state.owner}>
      {state.done ? <><b className="hr-badge" data-phase="Done">Approved</b> in {seconds(duration)} · {state.transfers.length} handoffs</> : playing ? <><Pixels agent={state.owner} busy /><strong>{owner.name}</strong><span>· {owner.doing}</span></> : <>Paused at {seconds(now)}</>}
    </div>
      {!state.done && <button type="button" className="hr-restart" aria-label="Restart" title="Restart" onClick={() => jump(0, true)}><RotateCcw size={15} /></button>}
      <button type="button" className="hr-play" onClick={() => state.done ? jump(0, true) : seek(now, !playing)}>{state.done ? <RotateCcw size={14} /> : playing ? <Pause size={14} /> : <Play size={14} />}{state.done ? "Replay" : playing ? "Pause" : "Resume"}</button>
    </footer>
    <span className="sr-only" role="status">{state.done ? "Brief approved after three handoffs." : playing ? `${owner.name} has the task.` : "Playback paused."}</span>
  </section></div>;
}
