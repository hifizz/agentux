"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./cards";
import { latest, resources, summaries } from "./resources";

const topics = ["AI agents", "Claude Code", "Cowork workflows", "Agent Skills", "MCP servers", "financial services", "code modernization", "enterprise security"];

const cues: { until: number; text: string }[] = [];
let period = 0;
function hold(text: string, ms: number) { period += ms; cues.push({ until: period, text }); }
topics.forEach((topic, index) => {
  hold(topic, 2592);
  for (let n = topic.length - 1; n > 0; n--) hold(topic.slice(0, n), 48);
  hold("", 216);
  const next = topics[(index + 1) % topics.length];
  for (let n = 1; n < next.length; n++) hold(next.slice(0, n), 72);
});

export function SearchButton({ open }: { open: () => void }) {
  const [hint, setHint] = useState(topics[0]);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;
    function start() {
      clearTimeout(timer);
      setHint(topics[0]);
      const origin = performance.now() + 2058;
      function tick() {
        const phase = (performance.now() - origin) % period;
        const cue = cues.find(c => c.until > phase) ?? cues[0];
        setHint(cue.text);
        timer = setTimeout(tick, Math.ceil(cue.until - phase));
      }
      if (!motion.matches) tick();
    }
    start();
    motion.addEventListener("change", start);
    return () => { clearTimeout(timer); motion.removeEventListener("change", start); };
  }, []);
  return <button type="button" aria-label="Search resources" aria-haspopup="dialog" className="ra-search-trigger" onClick={open}>
    <Icon name="search"/><span aria-hidden="true">Search {hint}<i/></span><kbd>⌘K</kbd>
  </button>;
}

export function ResourceSearch({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(-1);
  const term = query.trim().toLowerCase();
  const rows = term ? resources.filter(r => [r.title, r.type, ...r.products, summaries[r.href]].join(" ").toLowerCase().includes(term)).slice(0, 10) : latest;
  const count = rows.length + Number(Boolean(term));
  const allResults = "https://claude.com/resources/search?query=" + encodeURIComponent(query.trim());
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close(); }, []);
  function dismiss() { ref.current?.close(); onClose(); }
  function choose() {
    const target = rows[selected]?.href ?? (term ? allResults : undefined);
    if (target) window.location.assign(target);
  }
  return <dialog ref={ref} className="ra-dialog" aria-label="Search resources" onCancel={e => { e.preventDefault(); dismiss(); }} onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); dismiss(); } }} onClick={e => { if (e.target === ref.current) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss(); } }}>
    <form className="ra-query" onSubmit={e => { e.preventDefault(); choose(); }}>
      <Icon name="search" size={20}/>
      <input autoFocus type="search" role="combobox" aria-label="Search resources" aria-expanded={count > 0} aria-controls="atlas-results" aria-autocomplete="list" aria-activedescendant={selected >= 0 ? "atlas-option-"+selected : undefined} placeholder="Search resources" autoComplete="off" spellCheck={false} maxLength={100} value={query}
        onChange={e => { setQuery(e.target.value); setSelected(-1); }}
        onKeyDown={e => { if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; e.preventDefault(); const next = e.key === "ArrowDown" ? (selected + 1) % count : (selected <= 0 ? count - 1 : selected - 1); setSelected(next); document.getElementById("atlas-option-"+next)?.scrollIntoView({block:"nearest"}); }}/>
      <button aria-label="Search"><Icon name="arrow"/></button>
    </form>
    <div className="ra-results">{(!term || !rows.length) && <p>{term ? "No matching resources" : "Latest"}</p>}
      <ul id="atlas-results" role="listbox" aria-label="Search results">{rows.map((row,i) => <li key={row.href} role="option" id={"atlas-option-"+i} aria-selected={selected===i} onPointerMove={() => setSelected(i)} onClick={() => window.location.assign(row.href)}>
        <span className="ra-result-icon"><Icon name={row.type} size={20}/></span><span className="ra-result-copy"><strong>{row.title}</strong><small>{summaries[row.href] ?? ([...row.products, row.meta].filter(Boolean).join(" · "))}</small></span><em>{row.type}</em>
      </li>)}{term && <li role="option" className="ra-all" id={"atlas-option-"+rows.length} aria-selected={selected===rows.length} onPointerMove={() => setSelected(rows.length)} onClick={() => window.location.assign(allResults)}>View all results <Icon name="arrow"/></li>}</ul>
    </div>
  </dialog>;
}
