"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Details } from "./details";
import { hostMarks, HubSpot, modelMarks, ReplyIcon, RoutingIcon, SlackMark } from "./marks";
import { deadline, frame, money, time, type Run } from "./run";
import { Wires } from "./wires";
import "./chain.css";

function Blocks({ ms, trying }: { ms: number; trying: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(39);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setCount(Math.floor((entry.contentRect.width + 2) / 7)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const on = Math.round(ms / deadline * count);
  return <div className="fc-blocks" ref={ref} aria-hidden="true">{Array.from({ length: count }, (_, i) =>
    <i key={i} data-on={i < on || undefined} data-head={trying && i === on - 1 || undefined}/>
  )}</div>;
}

const labels = { waiting: "Waiting", trying: "Trying", failed: "Failed", answered: "Answered", skipped: "Not needed" };

function ModelRow({ row, index, next }: { row: Run["rows"][number]; index: number; next: boolean }) {
  const id = useId(), { model, status, ms, cost } = row;
  const used = status !== "waiting" && status !== "skipped";
  const Mark = modelMarks[index], Host = hostMarks[index];
  const label = status === "waiting" ? next ? "Up next" : "Waiting" : status === "trying" ? "Trying…" : model.result;
  const facts: [string,string][] = [["Model", model.name], ["Time", used ? `${time(ms)} of 5.0s` : "up to 5.0s"]];
  if (used) facts.push(["Cost", money(cost)]);
  if (status === "failed" && index === 0) facts.push(["Code", "429 · Too many requests"]);
  if ((status === "failed" && index === 1) || status === "answered") facts.push(["Tokens", `1,284 in · ${status === "answered" ? 412 : 0} out`]);
  facts.push(["Price", `${model.price} per 1M`]);
  if (status === "failed") facts.push(["Why", model.result]);

  return <li tabIndex={0} aria-describedby={id} className="fc-model fc-inspect" data-status={status}>
    <span className="fc-logo"><Mark/><span className="fc-number">{index + 1}</span></span>
    <div className="fc-identity"><div className="fc-names"><strong title={model.name}>{model.name}</strong><small>{model.provider}</small></div>
      <div className="fc-status" key={status} title={label}>{label}</div></div>
    <div className="fc-metrics"><span>{used ? time(ms) : "–"}</span><span>{used ? money(cost) : ""}</span></div>
    <Blocks ms={ms} trying={status === "trying"}/>
    <Details id={id} place={index < 2 ? "below" : "above"} icon={<Host/>} title={model.provider} subtitle={model.region} badge={labels[status]} tone={status} rows={facts}/>
  </li>;
}

function Endpoint({ run, response = false }: { run: Run; response?: boolean }) {
  const id = useId();
  const delivered = response && run.answered;
  const attempts = `${run.attempts} of 4`, subtitle = response ? delivered ? "412 tokens" : "Waiting…" : "openrouter/auto";
  const rows: [string,string][] = response ? [["Total time",run.duration],["Total cost",run.cost],["Attempts",attempts]] : [["Input","1,284 tokens"],["Order","Cheapest first, 5s each"],["Tried so far",attempts]];
  const quote = !response ? "Summarize this ticket for the on-call engineer: what broke, who’s affected and what the customer already tried." : delivered ? "Checkout fails for EU cards since 14:02 – about 40 merchants affected. The customer cleared caches and retried; the logs point to the new 3-D Secure step." : undefined;
  if (delivered) rows.push(["Output","412 tokens"]);
  return <div className="fc-endpoint fc-inspect" data-side={response ? "right" : "left"} data-delivered={delivered || undefined} tabIndex={0} aria-describedby={id}>
    <span className="fc-end-icon">{response ? <ReplyIcon delivered={delivered}/> : <RoutingIcon/>}</span>
    <div className="fc-caption"><strong>{response ? "Response" : "Request"}</strong><small key={response ? run.answered ? "done" : run.active < 0 ? "wait" : "trying" : "req"} title={subtitle}>{subtitle}</small>
      {delivered && <p className="fc-answer">{quote}</p>}
    </div>
    <Details id={id} place={response ? "end" : "start"} icon={response ? <SlackMark/> : <HubSpot/>}
      title={response ? "Slack · #support-escalations" : "HubSpot · Ticket #4821"} subtitle={response ? delivered ? "from Gemini 3.8 Pro" : "Waiting for an answer" : subtitle}
      badge={response ? delivered ? "Delivered" : "Pending" : undefined} tone={delivered ? "answered" : "waiting"} rows={rows}
      quote={quote}/>
  </div>;
}

export default function Demo() {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const timer = window.setInterval(() => setNow(performance.now() - start), 100);
    return () => clearInterval(timer);
  }, []);
  const run = frame(now);
  const state = run.answered ? "answered" : run.active >= 0 ? "trying" : "waiting";
  return <div className="fc-view"><div className="fc-stage"><section className="fc-chain" aria-label="Model fallback chain">
    <header className="fc-header"><strong title="Summarize support ticket">Summarize support ticket</strong>
      <div className="fc-totals" data-status={state}>
        <span className="fc-phase" key={state} role="status">{state === "trying" ? <>Attempt <b>{run.attempts}</b> of 4</> : state === "waiting" ? "Waiting" : "Answered"}</span>
        <span className="fc-total" aria-label="Time so far"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="6" cy="6" r="4.6"/><path d="M6 3.6V6l1.6 1" strokeLinecap="round"/></svg>{run.duration}</span><span className="fc-total" aria-label="Cost so far">{run.cost}</span>
      </div>
    </header>
    <div className="fc-flow"><Endpoint run={run}/><Wires kind="input" rows={run.rows}/><Wires kind="tree" rows={run.rows}/>
      <ol aria-label="Models in fallback order">{run.rows.map((row, i) => <ModelRow key={row.model.name} row={row} index={i} next={run.active >= 0 && i === run.active + 1}/>)}</ol>
      <Wires kind="output" rows={run.rows}/><Endpoint response run={run}/>
    </div>
  </section></div></div>;
}
