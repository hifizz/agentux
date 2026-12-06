"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useSpring } from "motion/react";
import { useMediaQuery } from "@/lib/use-media-query";

export function useLogScroll(count: number) {
  const list = useRef<HTMLOListElement>(null);
  const previousCount = useRef(count);
  const [following, setFollowing] = useState(true);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const position = useSpring(0, { stiffness: 320, damping: 36, mass: 1, restDelta: 0.2, restSpeed: 2 });

  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    let lastWritten = el.scrollTop;
    const unsubscribe = position.on("change", (y) => {
      if (!following) return;
      el.scrollTop = y;
      lastWritten = el.scrollTop;
    });
    function detach() {
      if (!el || !following || el.scrollHeight <= el.clientHeight) return;
      unsubscribe();
      position.jump(el.scrollTop);
      setFollowing(false);
    }
    function onWheel(e: WheelEvent) { if (e.deltaY < 0) detach(); }
    function onKey(e: KeyboardEvent) {
      if (["ArrowUp", "PageUp", "Home"].includes(e.key) || (e.key === " " && e.shiftKey)) detach();
    }
    function onScroll() {
      if (!el) return;
      if (following && el.scrollTop < lastWritten - 1) detach();
      else if (!following && el.scrollHeight - el.clientHeight - el.scrollTop <= 1) setFollowing(true);
    }
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchmove", detach, { passive: true });
    el.addEventListener("keydown", onKey);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      unsubscribe();
      position.jump(position.get());
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchmove", detach);
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("scroll", onScroll);
    };
  }, [position, following]);

  useLayoutEffect(() => {
    const appended = count === previousCount.current + 1;
    previousCount.current = count;
    const el = list.current;
    if (!el || !following) return;
    const end = el.scrollHeight - el.clientHeight;
    if (reduced || !appended) position.jump(end);
    else position.set(end);
  }, [count, following, position, reduced]);

  return { list, following, setFollowing };
}
