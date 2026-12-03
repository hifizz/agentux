"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

export function useDeltaStream(source: string, fast: boolean) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const cursor = useRef(0);
  const [received, setReceived] = useState(0);

  useEffect(() => {
    if (reduced || cursor.current >= source.length) return;
    const batch = Math.max(32, Math.ceil(source.length / 64));
    let timer = window.setTimeout(deliver, fast ? 0 : 120);
    function deliver() {
      const size = fast ? batch : 1 + Math.floor(Math.random() * (Math.random() < 0.15 ? 48 : 9));
      let end = Math.min(source.length, cursor.current + size);
      if (end < source.length && /[\uDC00-\uDFFF]/.test(source[end])) end++;
      cursor.current = end;
      setReceived(end);
      if (end < source.length) {
        const delay = fast ? 50 : 20 + Math.random() * 70 + (Math.random() < 0.08 ? 250 : 0);
        timer = window.setTimeout(deliver, delay);
      }
    }
    return () => window.clearTimeout(timer);
  }, [source, fast, reduced]);

  return reduced ? source : source.slice(0, received);
}
