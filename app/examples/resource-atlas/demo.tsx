"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Icon, ResourceCard } from "./cards";
import { resources } from "./resources";
import { ResourceSearch, SearchButton } from "./search";
import "./atlas.css";

const ease = "cubic-bezier(.645,.045,.355,1)";

export default function ResourceAtlas() {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => { stage.current?.toggleAttribute("data-clean", new URLSearchParams(location.search).has("record")); }, []);
  const home = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const transition = useRef<Animation | null>(null);
  const offset = useRef({ x: 0, y: 0 });
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const cancelClick = useRef(false);
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState(false);

  function pan(x: number, y: number) {
    const world = plane.current, view = frame.current;
    if (!world || !view) return;
    const dx = Math.max(0, (world.offsetWidth - view.clientWidth) / 2);
    const dy = Math.max(0, (world.offsetHeight - view.clientHeight) / 2);
    offset.current = { x: Math.min(dx, Math.max(-dx, x)), y: Math.min(dy, Math.max(-dy, y)) };
    world.style.translate = `${offset.current.x}px ${offset.current.y}px`;
  }

  const resizeCanvas = useCallback((open: boolean) => {
    const el = frame.current, anchor = home.current;
    if (!el || !anchor) return;
    const before = el.getBoundingClientRect();
    transition.current?.cancel();
    if (open && !el.matches(":popover-open")) el.showPopover();
    setExpanded(open);
    drag.current = null;
    delete el.dataset.dragging;
    offset.current = { x: 0, y: 0 };
    plane.current?.style.removeProperty("translate");
    const after = open ? { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight } : anchor.getBoundingClientRect();
    const box = (r: Pick<DOMRect, "top" | "left" | "width" | "height">, radius: string) => ({ top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: radius });
    const radius = getComputedStyle(anchor).borderRadius;
    const animation = el.animate([box(before, open ? radius : "0px"), box(after, open ? "0px" : radius)], { duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500, easing: ease });
    transition.current = animation;
    animation.onfinish = () => { if (!open) el.hidePopover(); transition.current = null; };
  }, []);

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); e.stopImmediatePropagation(); setSearch(s => !s);
      } else if (e.key === "Escape" && expanded && !search) {
        e.preventDefault(); resizeCanvas(false);
      }
    }
    window.addEventListener("keydown", shortcut, true);
    return () => window.removeEventListener("keydown", shortcut, true);
  }, [expanded, search, resizeCanvas]);

  function move(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 4) return;
    start.moved = true;
    cancelClick.current = true;
    e.currentTarget.dataset.dragging = "";
    e.currentTarget.setPointerCapture(e.pointerId);
    pan(offset.current.x + dx, offset.current.y + dy);
    start.x = e.clientX; start.y = e.clientY;
  }

  function end() { drag.current = null; if (frame.current) delete frame.current.dataset.dragging; }

  return <div ref={stage} className="ra-stage"><div ref={home} className="ra-home">
    <div ref={frame} popover="manual" className="ra-frame" data-open={expanded || undefined}
      onPointerDown={e => {
        cancelClick.current = false;
        if (!expanded || e.button !== 0 || !e.isPrimary || (e.target instanceof Element && e.target.closest("button"))) return;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
      }} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      onPointerLeave={() => { if (!drag.current?.moved) end(); }}
      onClickCapture={e => { if (cancelClick.current) { e.preventDefault(); e.stopPropagation(); cancelClick.current = false; } }}
      onKeyDown={e => {
        if (!expanded) return;
        const step = 100;
        const directions: Record<string, [number, number]> = { ArrowUp: [0, step], ArrowDown: [0, -step], ArrowLeft: [step, 0], ArrowRight: [-step, 0] };
        const delta = directions[e.key];
        if (delta) { e.preventDefault(); pan(offset.current.x + delta[0], offset.current.y + delta[1]); }
      }}>
      <button className="ra-expand" type="button" aria-expanded={expanded} aria-label={expanded ? "Close expanded resources canvas" : "Expand resources canvas"} onClick={() => resizeCanvas(!expanded)}><Icon name={expanded ? "close" : "expand"} size={20}/></button>
      <div className="ra-plane" ref={plane}>
        <div className="ra-center"><h1>Claude Resources</h1><p>Explore what’s new, learn the workflows, and evaluate what Claude can do for your team, all in one place.</p><SearchButton open={() => setSearch(true)}/></div>
        <ul className="ra-cards" aria-label="Featured resources">{resources.map((item, i) => {
          const style = { width: item.art ? 580 : 360, "--x": `${item.x}px`, "--ox": `${item.openX ?? item.x}px`, "--y": `${item.y}px`, "--i": i < 7 ? i : i - 7 };
          return <li key={item.href} style={style} data-outer={i >= 7 || undefined} data-plate={Boolean(item.art) || undefined}><ResourceCard item={item}/></li>;
        })}</ul>
      </div>
    </div>
    {search && <ResourceSearch onClose={() => {
      setSearch(false);
      frame.current?.querySelector<HTMLButtonElement>(".ra-search-trigger")?.focus({ preventScroll: true });
    }}/>}
  </div></div>;
}
