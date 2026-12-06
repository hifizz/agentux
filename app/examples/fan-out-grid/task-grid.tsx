import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { TaskDetail } from "./task-detail";
import { statuses, tasks, type Batch, type Status } from "./batch";

export function TaskGrid({ run, retry }: { run: Batch; retry: () => void }) {
  const grid = useRef<HTMLDivElement>(null), tipId = useId();
  const [focus, setFocus] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const [filter, setFilter] = useState<Status | null>(null);
  const active = pinned ?? focus;
  function pin(i: number) {
    setFocus(i);
    setPinned(p => p === i ? null : i);
  }
  function navigate(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") { setPinned(null); setFocus(null); return; }
    const last = tasks.length - 1, i = active ?? 0;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); pin(i); return; }
    const columns = getComputedStyle(e.currentTarget).gridTemplateColumns.split(" ").length;
    const moves: Record<string,number> = { ArrowLeft: i-1, ArrowRight: i+1, ArrowUp: i-columns, ArrowDown: i+columns, Home: 0, End: last };
    if (!(e.key in moves)) return;
    e.preventDefault(); setPinned(null); setFocus(Math.max(0, Math.min(last, moves[e.key])));
  }
  const step = Math.floor((run.counts.done + run.counts.failed) / tasks.length * 10);
  return <div className="fo-panel">
    <div className="fo-grid" ref={grid} role="group" tabIndex={0}
      aria-label="240 tasks. Use arrow keys to move and Enter to pin details." aria-describedby={active === null ? undefined : tipId}
      onKeyDown={navigate} onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setFocus(0); }}
      onBlur={() => setFocus(null)} onPointerLeave={() => setFocus(null)}>
      {run.cells.map(({status},i) => <span key={tasks[i].name} className="fo-cell" data-status={status} data-active={i === active || undefined}
        data-pinned={pinned === i || undefined} data-dim={!!filter && status !== filter || undefined} style={{ "--order": i } as CSSProperties}
        onPointerEnter={() => setFocus(i)} onClick={() => { grid.current?.focus({preventScroll:true}); pin(i); }}/>)}
    </div>
    <div className="fo-footer"><div className="fo-legend" role="group" aria-label="Show only">
      {statuses.map(status => <button key={status} type="button" className="fo-key" data-status={status} data-empty={!run.counts[status] || undefined}
        data-dim={!!filter && filter !== status || undefined} aria-pressed={filter === status} onClick={() => setFilter(previous => previous === status ? null : status)}>
        <i aria-hidden="true"/><span>{run.counts[status]}</span>{status}
      </button>)}
    </div>{run.counts.failed > 0 && <button className="fo-retry" type="button" onClick={retry}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 2v4a10 10 0 1 0 2 6M20 6a10 10 0 0 0-8-4"/></svg>Retry failed
    </button>}</div>
    {active !== null && <TaskDetail key={active} index={active} cell={run.cells[active]} grid={grid} id={tipId}/>}
    <span className="sr-only" role="status">{run.complete ? `Finished: ${run.counts.done} done, ${run.counts.failed} failed.` : `${step * 10}% of tasks settled.`}</span>
  </div>;
}
