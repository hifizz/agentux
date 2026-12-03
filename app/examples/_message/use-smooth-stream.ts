"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

export type SmoothStreamOptions = { minRate?: number; lag?: number };

export function useSmoothStream(target: string, { minRate = 60, lag = 0.6 }: SmoothStreamOptions = {}) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [count, setCount] = useState(0);
  const pos = useRef(0);
  const frame = useRef<number | null>(null);
  const size = target.length;

  const advance = useEffectEvent((dt: number) => {
    const rate = Math.max(minRate, (size - pos.current) / lag);
    pos.current = reduced ? size : Math.min(size, pos.current + rate * dt);
    setCount(Math.floor(pos.current));
    return pos.current < size;
  });

  useEffect(() => {
    pos.current = Math.min(pos.current, size);
    if (frame.current !== null) return;
    let last = performance.now();
    function tick(now: number) {
      const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
      last = now;
      frame.current = advance(dt) ? requestAnimationFrame(tick) : null;
    }
    frame.current = requestAnimationFrame(tick);
  }, [size, reduced]);

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  }, []);

  const shown = reduced ? size : Math.min(count, size);
  return { text: target.slice(0, shown), caughtUp: shown >= size };
}
