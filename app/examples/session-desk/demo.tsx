"use client";

import { useEffect, useRef, useState } from "react";
import { Composer } from "./composer";
import { MenuHost } from "./menu";
import { sessions, type Session } from "./sessions";
import { Sidebar, TrafficBar } from "./sidebar";
import { Transcript } from "./transcript";
import "./desk.css";

function blank(): Session { return { id: crypto.randomUUID(), title: "New session", repo: "", group: "Recents", blocks: [] }; }

export default function SessionDesk() {
  const host = useRef<HTMLDivElement>(null);
  const pending = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const [items, setItems] = useState(sessions);
  const [id, setId] = useState("payments"), [sample, setSample] = useState(true);
  const [narrow, setNarrow] = useState(false), [manualRail, setManualRail] = useState<boolean | null>(null);
  const expanded = manualRail ?? !narrow;
  const current = items.find(s => s.id === id) ?? items[0];

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setNarrow(entry.contentRect.width < 660));
    observer.observe(el);
    const timers = pending.current;
    return () => { observer.disconnect(); for (const timer of timers.values()) clearTimeout(timer); };
  }, []);

  function select(id: string) {
    setId(id); setSample(false);
    setItems(all => all.map(s => s.id === id && s.unread ? {...s, unread: false} : s));
    if (narrow) setManualRail(false);
  }
  function create() { const s = blank(); setItems(all => [s, ...all]); select(s.id); }
  function remove(id: string) {
    clearTimeout(pending.current.get(id)); pending.current.delete(id);
    const rest = items.filter(s => s.id !== id);
    if (!rest.length) rest.push(blank());
    setItems(rest); if (current.id === id) setId(rest[0].id);
  }
  function send(text: string) {
    const key = current.id;
    setItems(all => all.map(s => s.id !== key ? s : {...s, working: true, blocks: [...s.blocks, { kind: "prompt", text }]}));
    clearTimeout(pending.current.get(key));
    pending.current.set(key, setTimeout(() => {
      pending.current.delete(key);
      setItems(all => all.map(s => s.id !== key ? s : {...s, working: false, blocks: [...s.blocks, {kind: "preview"}]}));
    }, 1000));
  }
  return <div className="sd-stage"><div ref={host} role="group" aria-label="Demo of the coding desktop app" className="sd-window" data-rail={expanded} data-narrow={narrow || undefined} onKeyDown={e => {
    if (e.key === "Escape" && narrow && expanded) setManualRail(false);
    if (e.shiftKey && (e.metaKey || e.ctrlKey) && ["m", "i"].includes(e.key.toLowerCase())) {
      e.preventDefault(); host.current?.querySelector<HTMLButtonElement>(e.key.toLowerCase() === "m" ? ".sd-mode" : ".sd-model")?.click();
    }
  }}><MenuHost.Provider value={host}>
    <TrafficBar expanded={expanded} toggle={() => setManualRail(!expanded)}/>
    {narrow && expanded && <button className="sd-scrim" aria-label="Close sessions" onClick={() => setManualRail(false)}/>}
    <Sidebar items={items} active={current.id} select={select} create={create} remove={remove} change={(id, patch) => setItems(all => all.map(s => s.id === id ? {...s, ...patch} : s))}/>
    <div className="sd-main"><Transcript key={current.id} session={current} sample={sample}/><Composer key={"input-"+current.id} newSession={!current.repo} onSend={send}/></div>
  </MenuHost.Provider></div></div>;
}
