"use client";

import { ChevronDown, Sparkle } from "lucide-react";
import { useState } from "react";
import { formatDuration } from "./format";
import { StepIcon } from "./step-icon";
import { useElapsed } from "./use-ticker";
import type { AgentId, PlanStep } from "./types";
import "./live-session.css";

function StepTime({ step }: { step: PlanStep }) {
  const live = step.status === "active";
  const seconds = useElapsed(step.seconds ?? 0, live);
  if (step.status === "pending") return null;
  return <span className="ls-step__time">{formatDuration(seconds)}</span>;
}

export type TeamPlanProps = {
  title?: string;
  agentCount: number;
  steps: PlanStep[];
  elapsed: number;
  picked: AgentId | null;
  defaultOpen?: boolean;
  onApprove?: () => void;
};

export function TeamPlan({ title = "Team plan", agentCount, steps, elapsed, picked, defaultOpen = true, onApprove }: TeamPlanProps) {
  const [open, setOpen] = useState(defaultOpen);
  const doneCount = steps.filter((step) => step.status === "done").length;
  const active = steps.find((step) => step.status === "active");
  const status = doneCount === steps.length ? "done" : steps.every((step) => step.status === "pending") ? "proposed" : "running";
  const stateLabel = { proposed: "Awaiting approval", running: "Running", done: "Done" }[status];
  const count = status === "proposed" ? `${steps.length} steps` : `${doneCount}/${steps.length}`;

  return (
    <section className="ls-plan" data-status={status} data-open={open ? "" : undefined} aria-label={title}>
      <div className="ls-plan__card">
        <button type="button" className="ls-plan__head" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span className="ls-plan__spark"><Sparkle size={14} fill="currentColor" aria-hidden="true" /></span>
          <span className="ls-plan__heading">
            <span className="ls-plan__title">{title}</span>
            <span className="ls-plan__meta" data-status={status}>
              <span className="ls-plan__pulse" />
              <span>{stateLabel}</span>
              <span className="ls-plan__dot">·</span>
              <span>{agentCount} agents</span>
              {status !== "proposed" && (
                <>
                  <span className="ls-plan__dot">·</span>
                  <span className="ls-tnum">{formatDuration(elapsed)}</span>
                </>
              )}
            </span>
          </span>
          <span className="ls-plan__count ls-tnum">{count}</span>
          <ChevronDown className="ls-plan__chevron" size={14} aria-hidden="true" />
        </button>
        {status === "running" && active && (
          <p className="ls-plan__now" key={active.id}>{active.title}</p>
        )}
        <div
          className="ls-plan__bar"
          role="progressbar"
          aria-label="Plan progress"
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={doneCount}
          aria-valuetext={`${doneCount} of ${steps.length} done`}
        >
          <span style={{ transform: `scaleX(${steps.length ? doneCount / steps.length : 0})` }} />
        </div>
        <div className="ls-plan__body">
          <ol className="ls-plan__steps" inert={!open}>
            {steps.map((step) => (
              <li
                key={step.id}
                className="ls-step"
                data-status={step.status}
                data-faded={picked && !step.agents.includes(picked) ? "" : undefined}
                aria-current={step.status === "active" ? "step" : undefined}
              >
                <div className="ls-step__row">
                  <StepIcon status={step.status} />
                  <span className="ls-step__title" dir="auto">{step.title}</span>
                  <StepTime key={`${step.id}-${step.status}`} step={step} />
                </div>
              </li>
            ))}
          </ol>
        </div>
        {status === "proposed" && onApprove && (
          <div className="ls-plan__foot">
            <button type="button" className="ls-plan__start" onClick={onApprove}>Start</button>
          </div>
        )}
      </div>
      <p className="ls-sr" aria-live="polite">
        {status === "done" ? `${title} complete` : active ? `Working on: ${active.title}` : ""}
      </p>
    </section>
  );
}
