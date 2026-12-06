"use client";

import { useEffect, useReducer } from "react";
import { batch, finishTime, hold, money, tasks, type Retries } from "./batch";
import { TaskGrid } from "./task-grid";
import "./grid.css";

type Clock = { now: number; cycle: number; retries: Retries };
type Action = { tick: number } | { retry: number[] };
const initial: Clock = { now: 0, cycle: 0, retries: new Map() };

function advance(state: Clock, action: Action): Clock {
  if ("retry" in action) {
    const retries = new Map(state.retries);
    action.retry.forEach(i => retries.set(i, state.now));
    return { ...state, retries };
  }
  const now = state.now + action.tick;
  if (now >= finishTime(state.retries) + hold) return { ...initial, cycle: state.cycle + 1 };
  return { ...state, now };
}

function FanMark() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="3" cy="8" r="1.9"/>
    <path fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" d="M4 8h6m-5-0.1h2c1.6 0 .6-4.3 2.5-4.3h1M5 8h2c1.6 0 .6 4.3 2.5 4.3h1"/>
    {[.9,.6,.3].map((opacity,i) => <rect key={opacity} x="10.2" y={1.6+i*4.6} width="3.6" height="3.6" rx="1" opacity={opacity}/>)}
  </svg>;
}

export default function Demo() {
  const [clock, dispatch] = useReducer(advance,initial);
  useEffect(() => {
    let last = performance.now();
    const timer = window.setInterval(() => { const now = performance.now(); dispatch({ tick: now - last }); last = now; },100);
    return () => clearInterval(timer);
  }, []);
  const run = batch(clock.now, clock.retries);
  return <div className="fo-view"><div className="fo-stage"><section className="fo-board" aria-label="Fan-out grid">
    <header className="fo-header"><FanMark/><strong>Fan-out</strong><span className="fo-job" title="Enrich 240 leads">Enrich 240 leads</span>
      <div className="fo-totals"><span><b>{run.counts.done}</b> / {tasks.length}</span><b>{money(run.spent)}</b><span data-complete={run.complete || undefined}>{run.timing}</span></div>
    </header>
    <TaskGrid key={clock.cycle} run={run} retry={() => dispatch({retry:run.cells.flatMap((cell,i) => cell.status === "failed" ? [i] : [])})}/>
  </section></div></div>;
}
