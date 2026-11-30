"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/examples/Stage";
import { useSteps } from "@/components/examples/use-script";
import { TeamPlan } from "../_live-session/team-plan";
import type { PlanStep } from "../_live-session/types";

const STEPS = [
  { id: "trace", title: "Trace the queue updates", agents: ["researcher"], seconds: 84 },
  { id: "repro", title: "Reproduce the stuck queue with a failing test", agents: ["coder"], seconds: 52 },
  { id: "move", title: "Move the drain into the completion handler and update the three callers that still wait on the old promise", agents: ["writer", "orchestrator"], seconds: 96 },
  { id: "retry", title: "Add a retry limit for failed jobs", agents: ["coder"], seconds: 41 },
  { id: "types", title: "Update the job types and exports", agents: ["coder"], seconds: 18 },
  { id: "tests", title: "Run the queue regression tests", agents: ["coder"], seconds: 63 },
  { id: "docs", title: "Write the migration note", agents: ["writer"], seconds: 27 },
];

const phases = ["Proposed", "Working", "Finished"] as const;
type Phase = (typeof phases)[number];
const positions: Record<Phase, number> = { Proposed: -1, Working: 3, Finished: STEPS.length };
const delays = STEPS.map(() => 1100);

function snapshot(position: number): PlanStep[] {
  return STEPS.map(({ seconds, ...step }, index) => {
    if (index < position) return { ...step, status: "done", seconds };
    if (index === position) return { ...step, status: "active", seconds: 0 };
    return { ...step, status: "pending" };
  });
}

function Plan({ position, onApprove }: { position: number; onApprove: () => void }) {
  const working = position >= 0 && position < STEPS.length;
  const base = STEPS.slice(0, Math.max(0, position)).reduce((sum, step) => sum + step.seconds, 0);
  const [tickAt, setTickAt] = useState({ position, seconds: 0 });
  useEffect(() => {
    if (!working) return;
    const id = window.setInterval(() => setTickAt((t) => ({ position, seconds: (t.position === position ? t.seconds : 0) + 1 })), 1000);
    return () => window.clearInterval(id);
  }, [position, working]);
  const elapsed = base + (working && tickAt.position === position ? tickAt.seconds : 0);
  return <TeamPlan agentCount={3} steps={snapshot(position)} elapsed={elapsed} picked={null} onApprove={onApprove} />;
}

function Playback({ onReplay }: { onReplay: () => void }) {
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState<Phase | null>(null);
  const tick = useSteps(delays, started && selected === null);
  const position = selected ? positions[selected] : started ? tick : -1;
  const phase: Phase = position < 0 ? "Proposed" : position >= STEPS.length ? "Finished" : "Working";
  const select = (next: Phase) => {
    setStarted(true);
    setSelected(next);
  };
  return (
    <Stage onReplay={onReplay} actions={phases.map((label) => ({
      label, pressed: phase === label, onClick: () => select(label),
    }))}>
      <div className="mx-auto w-full max-w-sm">
        <Plan position={position} onApprove={() => setStarted(true)} />
      </div>
    </Stage>
  );
}

export default function Demo() {
  const [run, setRun] = useState(0);
  return <Playback key={run} onReplay={() => setRun((value) => value + 1)} />;
}
