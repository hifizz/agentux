"use client";

import { useEffect, useRef, useState } from "react";
import { articles, type Topic } from "../articles";
import { TopicPicker } from "../toolbar";
import { canonical, contents, markdown, story } from "./guide";

export function CopyButton({ value, label = "Copy" }: { value?: string; label?: string }) {
  const [message, setMessage] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);
  return <button type="button" aria-label={message || label} aria-live="polite" onClick={async () => {
    try { await navigator.clipboard.writeText(value ?? location.href); setMessage("Copied"); }
    catch { setMessage("Copy unavailable"); }
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setMessage(""), 1600);
  }}>{message || label}</button>;
}

const groups = contents.filter(h => h.level === 2).map(h => {
  const following = contents.slice(contents.indexOf(h) + 1);
  const boundary = following.findIndex(s => s.level === 2);
  return { ...h, children: following.slice(0, boundary < 0 ? undefined : boundary) };
});

export function ReadingGuide() {
  const rail = useRef<HTMLElement>(null);
  const [active, setActive] = useState(groups[0].id);
  const [percent, setPercent] = useState(0);
  const [pastTitle, setPastTitle] = useState(false);
  useEffect(() => {
    const view = rail.current?.closest<HTMLElement>(".pj-scroll");
    const body = view?.querySelector<HTMLElement>(".jr-body"), title = view?.querySelector("h1");
    if (!view || !body || !title) return;
    const headings = [...body.querySelectorAll<HTMLElement>("h2[id],h3[id]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = view.getBoundingClientRect().top;
      const extent = body.getBoundingClientRect().bottom - top + view.scrollTop - view.clientHeight;
      const progress = Math.min(100, Math.max(0, 100 * view.scrollTop / Math.max(1, extent)));
      view.style.setProperty("--read-progress", `${progress}%`);
      setPercent(Math.round(progress));
      setPastTitle(title.getBoundingClientRect().bottom <= top);
      const threshold = top + view.clientHeight * .4;
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > threshold) break;
        current = heading;
      }
      if (current) setActive(current.id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(view); observer.observe(body);
    view.addEventListener("scroll",schedule,{ passive: true });
    schedule();
    return () => { observer.disconnect(); view.removeEventListener("scroll",schedule); cancelAnimationFrame(frame); };
  }, []);
  const cells = Math.round(percent * 28 / 100);
  const url = encodeURIComponent(canonical), subject = encodeURIComponent(story.title);
  return <aside className="jr-rail" ref={rail} aria-label="Article navigation">
    <div className="jr-rail-title" data-show={pastTitle || undefined}>{story.title}</div>
    <nav className="jr-tree" aria-label="Table of contents"><div className="jr-label">Tree</div>{groups.map(g => {
      const open = g.id === active || g.children.some(c => c.id === active);
      return <div key={g.id}><a href={`#${g.id}`} aria-current={active === g.id ? "location" : undefined} aria-expanded={g.children.length ? open : undefined}><span aria-hidden="true">└</span>{g.title}</a>
        {g.children.length > 0 && <div className="jr-subtree" data-open={open || undefined} inert={!open}><div>{g.children.map(c => <a key={c.id} href={`#${c.id}`} aria-current={active === c.id ? "location" : undefined}><span aria-hidden="true">└</span>{c.title}</a>)}</div></div>}
      </div>;
    })}</nav>
    <div className="jr-meter"><span aria-hidden="true"><b>{"▓".repeat(cells)}</b>{"░".repeat(28-cells)}</span><span className="jr-percent">{String(percent).padStart(2,"0")}%</span></div>
    <div className="jr-read-time">{story.minutes} min read</div>
    <div className="jr-share"><div className="jr-label">Share</div>
      <a target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${subject}&url=${url}`}>X.com</a>
      <a target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}>LinkedIn</a>
      <a href={`mailto:?subject=${subject}&body=${url}`}>Email</a><CopyButton label="Copy URL"/><CopyButton value={markdown} label="Copy markdown"/>
    </div>
  </aside>;
}

export function Related() {
  const [topic, setTopic] = useState<Topic>("All"), [limit, setLimit] = useState(5);
  const items = articles.filter(a => a.slug !== story.slug && (topic === "All" || a.topic === topic));
  return <section className="jr-related" aria-label="Related posts"><h2>Related posts</h2>
    <TopicPicker topic={topic} select={t => { setTopic(t); setLimit(5); }}/>
    {items.slice(0,limit).map(a => <a className="jr-related-row" key={a.slug} href={`https://claude.dev/blog/${a.slug}/`}><span>{a.date}</span><strong>{a.title}</strong><span>{a.minutes} min</span></a>)}
    {limit < items.length && <button className="jr-more" aria-label="Load more posts" onClick={() => setLimit(n => n+5)}>Load more</button>}
    <a className="jr-return" href="../../">← Back to all articles</a>
  </section>;
}
