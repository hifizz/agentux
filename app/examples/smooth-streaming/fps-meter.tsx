"use client";

import { useEffect, useState } from "react";
import { Gauge } from "lucide-react";

export function FpsMeter() {
  const [fps, setFps] = useState<number | null>(null);
  const [low, setLow] = useState<number | null>(null);

  useEffect(() => {
    let frame = 0;
    let frames = 0;
    let start = 0;
    let last = 0;

    function tick(now: number) {
      frames++;
      const elapsed = now - last;
      if (elapsed >= 400) {
        const rate = Math.round(frames * 1000 / elapsed);
        setFps(rate);
        if (now - start > 500) setLow((previous) => Math.min(previous ?? rate, rate));
        frames = 0;
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function resumeIfVisible() {
      cancelAnimationFrame(frame);
      if (document.hidden) return;
      frames = 0;
      start = last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    resumeIfVisible();
    document.addEventListener("visibilitychange", resumeIfVisible);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", resumeIfVisible);
    };
  }, []);

  const color = fps === null ? "currentColor" : fps >= 55 ? "#22c55e" : fps >= 40 ? "#eab308" : "#ef4444";
  return (
    <div role="group" aria-label="页面帧率" className="flex w-fit shrink-0 items-center gap-3 text-ch-ink">
      <span aria-hidden className="size-2.5 rounded-full" style={{ background: color, boxShadow: fps === null ? undefined : `0 0 10px ${color}` }} />
      <span className="flex items-baseline gap-1.5">
        <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums">{fps ?? "—"}</span>
        <span className="text-sm text-ch-ink-muted">FPS</span>
      </span>
      <span className="flex items-center gap-1 text-xs text-ch-ink-muted tabular-nums"><Gauge size={13} aria-hidden />最低 {low ?? "—"}</span>
    </div>
  );
}
