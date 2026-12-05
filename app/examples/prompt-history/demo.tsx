"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/examples/Stage";
import { frame, period } from "./history";
import { PromptHistory } from "./prompt-history";

const beats = [0, 1200, 2400, 3000, 4200, 6000, 7200];
for (const [start, end] of [[360, 1200], [4560, 6000]]) {
  for (let time = start; time < end; time += 30) beats.push(time);
}
beats.sort((a, b) => a - b);

function Playback({ replay }: { replay: () => void }) {
  const [state, setState] = useState(() => frame(0));
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;
    const start = performance.now();
    function advance() {
      clearTimeout(timer);
      if (reduced.matches) {
        setState(frame(7200));
        return;
      }
      const now = (performance.now() - start) % period;
      setState(frame(now));
      timer = setTimeout(advance, Math.ceil((beats.find(t => t > now) ?? period) - now));
    }
    advance();
    reduced.addEventListener("change", advance);
    return () => { clearTimeout(timer); reduced.removeEventListener("change", advance); };
  }, [playing]);

  useEffect(() => {
    if (playing || state.writing === null) return;
    const id = setTimeout(() => setState(s => ({ ...s, writing: null })), 1200);
    return () => clearTimeout(id);
  }, [playing, state.writing]);

  return <Stage onReplay={replay} status="Edit a prompt to branch, or open a faded prompt to return to its version.">
    <div className="mx-auto min-h-[240px] w-full max-w-[580px]">
      <PromptHistory state={state} pause={() => setPlaying(false)} change={setState} />
    </div>
  </Stage>;
}

export default function Demo() {
  const [run, setRun] = useState(0);
  return <Playback key={run} replay={() => setRun(n => n + 1)} />;
}
