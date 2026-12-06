"use client";

import { useEffect, useRef, useState } from "react";
import { PixelMascot } from "./glyphs";

const sections = [
  ["H", "Home", "#"], ["M", "Mods", "https://claude.dev/mods/"],
  ["D", "Docs", "https://code.claude.com/docs"], ["T", "Terminal", "https://claude.dev/terminal/"],
];
const clients = [
  ["Desktop", "https://claude.ai/claude-code/desktop-download"], ["VS Code", "https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code"],
  ["JetBrains", "https://plugins.jetbrains.com/plugin/27310-claude-code-beta-"], ["Web", "https://claude.ai/code"], ["Slack", "https://claude.com/claude-for-slack"],
];

export function Navigation({ home, homeHref = "#" }: { home?: () => void; homeHref?: string }) {
  const [menu, setMenu] = useState<"clients" | "sections" | null>(null);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => { if (e.target instanceof Node && !nav.current?.contains(e.target)) setMenu(null); };
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.altKey || e.ctrlKey || e.target instanceof HTMLInputElement || e.repeat) return;
      if (e.key === "Escape") { if (menu === "clients") trigger.current?.focus(); setMenu(null); return; }
      const dest = sections.find(([k]) => k === e.key.toUpperCase());
      if (!dest) return;
      e.preventDefault(); if (dest[0] === "H") { setMenu(null); if (home) home(); else window.location.assign(homeHref); } else window.location.assign(dest[2]);
    };
    document.addEventListener("pointerdown",close); window.addEventListener("keydown",key);
    return () => { document.removeEventListener("pointerdown",close); window.removeEventListener("keydown",key); };
  }, [home, homeHref, menu]);
  function links() { return sections.map(([key, label, href]) => <a key={key} href={key === "H" ? homeHref : href} aria-current={key === "H" && home ? "page" : undefined} onClick={e => { if (key === "H" && home) { e.preventDefault(); setMenu(null); home(); } }}><span>[{key}]</span> {label}</a>); }
  return <nav className="pj-nav" ref={nav} aria-label="Journal navigation" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null); }}>
    <div className="pj-nav-grid"><a href={homeHref} className="pj-brand" aria-label={home ? "Replay homepage" : "Back to journal"} onClick={e => { if (home) { e.preventDefault(); home(); } }}><PixelMascot/></a>
      <div className="pj-links">{links()}</div>
      <div className="pj-clients" onPointerEnter={e => { if (e.pointerType === "mouse") setMenu("clients"); }} onPointerLeave={e => { if (e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement)) setMenu(null); }}>
        <button ref={trigger} className="pj-client-toggle" aria-expanded={menu === "clients"} aria-haspopup="true" onClick={e => { if (e.detail && matchMedia("(hover:hover)").matches) setMenu("clients"); else setMenu(m => m === "clients" ? null : "clients"); }}>Try Claude Code <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4"/></svg></button>
        <div className="pj-client-options" data-open={menu === "clients" || undefined} inert={menu !== "clients"}>{clients.map(([name,href],i) => <a key={name} href={href}>{name}{i > 0 && <span>↗</span>}</a>)}</div>
      </div><button aria-label="menu" aria-expanded={menu === "sections"} className="pj-burger" onClick={() => setMenu(m => m === "sections" ? null : "sections")}><i/><i/><i/></button>
    </div>{menu === "sections" && <div className="pj-mobile-links">{links()}</div>}
  </nav>;
}
