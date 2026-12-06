import { useLayoutEffect, useRef, type RefObject } from "react";
import { money, tasks, time, type Batch } from "./batch";

export function TaskDetail({ index, cell, grid, id }: {
  index: number; cell: Batch["cells"][number]; grid: RefObject<HTMLDivElement | null>; id: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const tip = ref.current, anchor = grid.current?.children[index], panel = grid.current?.parentElement;
    if (!tip || !panel || !anchor) return;
    function place() {
      if (!tip || !panel || !anchor) return;
      const b = anchor.getBoundingClientRect(), p = panel.getBoundingClientRect();
      const center = b.x - p.x + b.width / 2;
      const x = Math.max(8, Math.min(center - tip.offsetWidth / 2, p.width - 8 - tip.offsetWidth));
      const above = b.y - p.y >= tip.offsetHeight + 10;
      tip.style.left = x + "px";
      tip.style.top = (above ? b.top - p.top - tip.offsetHeight - 10 : b.bottom - p.top + 10) + "px";
      tip.style.transformOrigin = (center - x) + "px " + (above ? "bottom" : "top");
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(panel); observer.observe(tip);
    return () => observer.disconnect();
  }, [grid,index]);
  const task = tasks[index], {status,tries,elapsed,cost} = cell;
  const meta = status === "queued" ? "Waiting for a worker" : `Researcher ${task.worker} · ${time(elapsed)} · ${money(cost)}` + (tries > 1 ? ` · ${tries} attempts` : "");
  const note = status === "done" ? task.result : status === "failed" || status === "retrying" ? task.failure ?? "Timed out after 30s" : null;
  return <div className="fo-detail" ref={ref} id={id} role="tooltip" data-status={status}>
    <div className="fo-detail-head"><b>{task.name}</b><span className="fo-pill">{status}</span></div>
    <span className="fo-detail-meta">{meta}</span>
    {note && <span className="fo-note">{note}</span>}
  </div>;
}
