"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { articles, shippingGuide, type Article, type Topic } from "./articles";
import { PixelGlyph } from "./glyphs";
import { Navigation } from "./navigation";
import { Toolbar } from "./toolbar";
import "./journal.css";

function Minutes({ value }: { value: number }) {
  return <>{value} <span className="pj-long">minutes</span><span className="pj-short">min</span></>;
}

function Post({ item, index }: { item: Article; index: number }) {
  return <a className="pj-post pj-enter" data-feature={index === 0 || undefined} href={item.slug === shippingGuide.slug ? `blog/${item.slug}/` : `https://claude.dev/blog/${item.slug}/`} style={{ animationDelay: `calc(var(--lead) + ${230 + index * 70}ms)` }}>
    {index === 0 ? <><div className="pj-tile"><PixelGlyph name={item.glyph}/></div><div className="pj-feature-copy">
      <div className="pj-meta"><span className="pj-chip">Featured</span><span className="pj-topic">{item.topic}</span><span className="pj-feature-date">{item.date}</span><span className="pj-minutes"><Minutes value={item.minutes}/></span></div>
      <h2 data-title>{item.title}</h2><p className="pj-author">{item.author}</p>
    </div></> : <><div className="pj-when"><PixelGlyph name={item.glyph}/><span>{item.date}</span></div><h3 data-title>{item.title}</h3><div className="pj-readtime"><Minutes value={item.minutes}/></div></>}
  </a>;
}

function Index({ replay, restart }: { replay: boolean; restart: () => void }) {
  const root = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  const [topic, setTopic] = useState<Topic>("All");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState(false);
  const [limit, setLimit] = useState(10);
  const filtered = articles.filter(a => (topic === "All" || topic === a.topic) && a.title.toLowerCase().includes(query.trim().toLowerCase()));
  const remaining = filtered.length > limit;
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let first = true;
    try {
      first = Date.now() - Number(localStorage.getItem("pixel-journal.last-intro")) >= 86400000;
      if (first) localStorage.setItem("pixel-journal.last-intro", String(Date.now()));
    } catch {}
    const typed = (first || replay || new URLSearchParams(location.search).has("replay")) && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.dataset.entry = typed ? "type" : "quick";
    const timer = setTimeout(() => { el.dataset.entry = "done"; }, typed ? 3300 : 1500);
    return () => clearTimeout(timer);
  }, [replay]);
  const settle = () => { if (root.current) root.current.dataset.entry = "done"; };
  const more = useCallback(() => { settle(); setLimit(n => n + 5); }, []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target instanceof HTMLInputElement || (e.target instanceof HTMLElement && e.target.isContentEditable)) return;
      if (e.key.toLowerCase() === "s") { e.preventDefault(); settle(); setSearch(true); input.current?.focus(); }
      if (remaining && e.key.toLowerCase() === "r") { e.preventDefault(); more(); }
    }
    window.addEventListener("keydown",key); return () => window.removeEventListener("keydown",key);
  }, [remaining, more]);
  return <div className="pj-shell" ref={root}><div className="pj-scroll" data-scroll>
    <Navigation home={restart}/>
    <main className="pj-layout"><div className="pj-rail"><h1 data-heading><span data-word data-typing>claude.dev</span><i data-caret aria-hidden="true"/></h1>
      <div className="pj-wash"><p className="pj-sub pj-enter" data-intro-copy>Sharing tips, tricks, and POVs from Anthropic’s developers.</p></div>
    </div><section className="pj-index pj-wash" aria-label="Articles">
      <Toolbar topic={topic} select={t => { settle(); setTopic(t); setLimit(10); }} query={query} change={v => { settle(); setQuery(v); setLimit(10); }} open={search} setOpen={setSearch} input={input}/>
      <div className="pj-posts" data-posts>{filtered.slice(0,limit).map((item,i) => <Post key={item.slug} item={item} index={i}/>)}{!filtered.length && <p className="pj-empty">Nothing here yet — try another tab, or clear the search.</p>}</div>
      {remaining && <button type="button" className="pj-load pj-enter" aria-label="Load five more posts" onClick={more}><span>Load more</span><span>Press R to load more</span></button>}
    </section></main>
  </div></div>;
}

export default function PixelJournal() {
  const [run, setRun] = useState(0);
  const restart = useCallback(() => setRun(n => n + 1), []);
  return <Index key={run} replay={run > 0} restart={restart}/>;
}
