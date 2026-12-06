"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Copy,
  Eye,
  Hand,
  ListChecks,
  LockKeyhole,
  MessageCircleMore,
} from "lucide-react";
import { chapters } from "./story";
import { Phone } from "./phone";
import "./storyboard.css";

const icons = [ListChecks, Copy, MessageCircleMore, Hand, LockKeyhole, Eye];
const cut = 0.11 * 0.7;
const length = (c: (typeof chapters)[number]) => c.to - c.from + cut;
const starts = chapters.map((_, i) =>
  chapters.slice(0, i).reduce((s, c) => s + length(c), 0),
);
const period = chapters.reduce((s, c) => s + length(c), 0);

export default function Demo() {
  const root = useRef<HTMLDivElement>(null),
    clock = useRef(0);
  const [now, setNow] = useState(0);
  const selected = starts.findLastIndex((t) => t <= now);
  const current = chapters[selected],
    offset = Math.min(now - starts[selected], current.to - current.from);
  const select = (i: number) => {
    const c = chapters[i];
    clock.current =
      starts[i] +
      (matchMedia("(prefers-reduced-motion: reduce)").matches
        ? (c.to - c.from) * 0.6
        : 0);
    setNow(clock.current);
  };
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let onscreen = false,
      frame = 0,
      last = 0,
      paint = 0;
    const tick = (stamp: number) => {
      if (last)
        clock.current = (clock.current + (stamp - last) * 0.0007) % period;
      last = stamp;
      if (stamp - paint >= 30) {
        setNow(clock.current);
        paint = stamp;
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduce.matches) {
        const i = starts.findLastIndex((t) => t <= clock.current);
        clock.current = starts[i] + (chapters[i].to - chapters[i].from) * 0.6;
        setNow(clock.current);
      } else if (onscreen && !document.hidden)
        frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  function column(start: number, title: string) {
    return (
      <div className={`br-column br-column-${start}`}>
        <h2>{title}</h2>
        <ul>
          {chapters.slice(start, start + 3).map((chapter, j) => {
            const i = j + start,
              Icon = icons[i],
              active = selected === i;
            return (
              <li
                key={chapter.name}
                data-active={active}
                style={
                  {
                    "--p": active ? offset / (current.to - current.from) : 0,
                  } as CSSProperties
                }
              >
                <Icon
                  className="br-feature-icon"
                  size={32}
                  strokeWidth={1.25}
                  aria-hidden
                />
                <div className="br-description">
                  <h3>
                    <button
                      aria-current={active ? "true" : undefined}
                      type="button"
                      onClick={() => select(i)}
                    >
                      {chapter.name}
                    </button>
                  </h3>
                  <p>{chapter.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
  return (
    <section className="br-stage" aria-label="Assistant in six scenes">
      <div
        className="br-layout"
        ref={root}
        data-cut={now - starts[selected] > offset}
      >
        {column(0, "Built for judgment")}
        <Phone name={current.thread} time={current.from + offset} />
        {column(3, "Safe, secure, private")}
      </div>
    </section>
  );
}
