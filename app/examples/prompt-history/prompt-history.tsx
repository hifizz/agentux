"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowUp, CornerDownRight, Pencil } from "lucide-react";
import { PixelMark } from "../_trace-kit/pixel-mark";
import { FileTag } from "./file-tag";
import { branches, money, type HistoryState } from "./history";
import "./history.css";

const marks = ["101111000", "010111010", "111111000", "000101111", "000111111", "111010111"];
const colors = ["var(--ph-agent)", "#a651f0", "#13b3a0", "#f28a2e", "#ee3e9e", "#5fc88a"];

export function PromptHistory({ state, pause, change }: {
  state: HistoryState;
  pause: () => void;
  change: (state: HistoryState) => void;
}) {
  const { turns, head, writing, draft } = state;
  const { rows, versions, gutter, tip } = branches(turns, head);
  const list = useRef<HTMLOListElement>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const focus = (i: number) => list.current?.children[i]?.querySelector<HTMLElement>("input, button")?.focus();
  function update(next: HistoryState, row: number) {
    flushSync(() => { pause(); setCursor(row); change(next); });
    focus(row);
  }
  function navigate(event: KeyboardEvent, i: number) {
    const to = { ArrowUp: Math.max(0, i - 1), ArrowDown: Math.min(turns.length - 1, i + 1), Home: 0, End: turns.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    update({ ...state, draft: null }, to);
  }
  function send() {
    if (!draft) return;
    const source = turns[draft.row];
    const prompt = draft.text.trim();
    if (!prompt || prompt === source.prompt) return;
    const index = turns.length;
    update({ turns: [...turns, { ...source, prompt }], head: index, writing: index, draft: null }, index);
  }

  return <section className="ph-card" aria-label="Prompt history" onFocusCapture={pause}>
    <header className="ph-heading">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
        <path d="M4.5 5v8m0-6q0 4 6 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
        <rect x="2" y="2.5" width="5" height="5" rx="1.5" /><rect x="9" y="8.5" width="4.5" height="4.5" rx="1.3" />
      </svg>
      <strong>Prompt history</strong><span className="ph-chat">Field guide</span>
      <span className="ph-summary" aria-live="polite">{turns.length} prompts<span className="ph-versions">{versions > 1 && ` · ${versions} versions`}</span> · {money(turns.reduce((n, t) => n + t.cents, 0))}</span>
    </header>
    <div className="ph-scroll" style={{ height: turns.length * 30 + 10 }}>
      <svg className="ph-rail" aria-hidden width={gutter} height={turns.length * 30}>
        {rows.map(({ edge, active, version }, i) => edge && <path key={i} d={edge} pathLength={1} data-active={active} data-fork={!!version} />)}
        {rows.map(({ x, y, active }, i) => <circle key={i} cx={x} cy={y} r={i === head ? 4.5 : 3.5} data-active={active} data-head={i === head} />)}
      </svg>
      <ol ref={list} aria-label="Prompts" style={{ paddingLeft: gutter }}>
        {turns.map((turn, i) => {
          const { active, version } = rows[i];
          const editing = draft?.row === i;
          const tabIndex = (cursor ?? head) === i ? 0 : -1;
          return <li key={i} data-active={active} data-writing={writing === i} aria-current={head === i ? "step" : undefined}>
            <PixelMark pattern={marks[i % marks.length]} color={colors[i % colors.length]} busy={writing === i} />
            {editing ? <form className="ph-edit" onSubmit={e => { e.preventDefault(); send(); }}>
              <input aria-label="Edit prompt" value={draft.text} tabIndex={tabIndex}
                onFocus={() => setCursor(i)}
                onChange={e => change({ ...state, draft: { row: i, text: e.target.value } })}
                onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); update({ ...state, draft: null }, i); } }} />
              <button type="submit" tabIndex={tabIndex} aria-label="Send edited prompt" disabled={!draft.text.trim() || draft.text.trim() === turn.prompt}><ArrowUp size={13} /></button>
            </form> : <>
              <button type="button" className="ph-prompt" tabIndex={tabIndex} title={turn.prompt}
                aria-label={[turn.prompt, version && `version ${version}`, writing === i && "writing", turn.files.join(", "), active ? "edit" : "open previous version"].filter(Boolean).join(", ")}
                onFocus={() => setCursor(i)} onKeyDown={e => navigate(e, i)}
                onClick={() => active ? update({ ...state, draft: { row: i, text: turn.prompt } }, i) : update({ ...state, head: tip(i), draft: null, writing: null }, tip(i))}>
                <span dir="auto">{turn.prompt}</span>{active ? <Pencil size={12} /> : <CornerDownRight size={12} />}
              </button>
              <span className="ph-meta" aria-hidden>
                {version && <span className="ph-version">v{version}</span>}
                <FileTag files={turn.files} /><span className="ph-cost">{money(turn.cents)}</span>
              </span>
            </>}
          </li>;
        })}
      </ol>
    </div>
  </section>;
}
