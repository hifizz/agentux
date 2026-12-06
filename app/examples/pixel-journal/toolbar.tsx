"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { topics, type Topic } from "./articles";

type Props = {
  topic: Topic; select: (topic: Topic) => void;
  query: string; change: (value: string) => void;
  open: boolean; setOpen: (open: boolean) => void;
  input: RefObject<HTMLInputElement | null>;
};

export function TopicPicker({ topic, select }: Pick<Props, "topic" | "select">) {
  const tabs = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState<number>(topics.length);
  const [expanded, setExpanded] = useState(false);
  useLayoutEffect(() => {
    const el = tabs.current;
    const ruler = el?.querySelector("i");
    if (!el || !ruler) return;
    const measure = () => {
      const c = getComputedStyle(el), cell = ruler.getBoundingClientRect().width;
      const gap = parseFloat(c.columnGap), available = el.clientWidth - parseFloat(c.paddingRight);
      let used = 0, n = 0;
      for (const t of topics) {
        const w = t.length * cell + (n ? gap : 0);
        if (used + w + (n === topics.length - 1 ? 0 : gap + 3 * cell) > available) break;
        used += w; n++;
      }
      setCount(n);
    };
    const observer = new ResizeObserver(measure); observer.observe(el); observer.observe(ruler); measure();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const outside = (e: PointerEvent) => { if (e.target instanceof Node && !more.current?.contains(e.target)) setExpanded(false); };
    document.addEventListener("pointerdown", outside); return () => document.removeEventListener("pointerdown", outside);
  }, [expanded]);
  const button = (t: Topic) => <button type="button" key={t} aria-pressed={topic === t} onClick={() => { select(t); setExpanded(false); }}>{t.toUpperCase()}</button>;
  return <div ref={tabs} className="pj-topics"><i aria-hidden="true">M</i>{topics.slice(0,count).map(button)}
      {count < topics.length && <div className="pj-overflow" ref={more} onKeyDown={e => { if (e.key === "Escape") setExpanded(false); }}><button type="button" aria-label="More categories" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>···</button>{expanded && <div className="pj-topic-menu">{topics.slice(count).map(button)}</div>}</div>}
  </div>;
}

export function Toolbar({ topic, select, query, change, open, setOpen, input }: Props) {
  useEffect(() => { if (open) input.current?.focus({preventScroll:true}); }, [open, input]);
  return <div className="pj-toolbar pj-enter" data-search={open || undefined} style={{ animationDelay: "calc(var(--lead) + 160ms)" }}>
    <TopicPicker topic={topic} select={select}/>
    <div className="pj-search" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget) && !query) setOpen(false); }}>
      <button type="button" aria-label="Open search" aria-expanded={open} onClick={() => { setOpen(true); input.current?.focus(); }}><span>[S]</span> SEARCH</button>
      <div className="pj-input"><input ref={input} aria-label="Search articles" placeholder="Type anything here" value={query} tabIndex={open ? 0 : -1} autoComplete="off" spellCheck={false} onChange={e => change(e.target.value)} onKeyDown={e => { if (e.key === "Escape") { change(""); setOpen(false); e.currentTarget.blur(); } }}/>{query && <button aria-label="Clear search" onClick={() => { change(""); input.current?.focus(); }}>×</button>}</div>
    </div>
  </div>;
}
