import { branches, sample } from "@/app/examples/prompt-history/history";

const { rows } = branches(sample, sample.length - 1);

export function PromptHistoryPreview() {
  return (
    <div aria-hidden className="w-[85%] max-w-80 rounded-xl bg-card p-3 text-[10px] shadow-sm ring-1 ring-foreground/10">
      <div className="mb-1 flex justify-between gap-2"><strong>Prompt history</strong><span className="text-foreground/45">3 versions</span></div>
      <div className="relative">
        <svg viewBox="12 0 38 180" width="27" height="126" className="absolute left-0 top-0">
          {rows.map((r, i) => <path key={i} d={r.edge} stroke={r.active ? "#83c7fe" : "currentColor"} opacity={r.active ? 1 : .16} strokeWidth="2" fill="none" />)}
          {rows.map((r, i) => <circle key={i} cx={r.x} cy={r.y} r="3.5" fill={r.active ? "#2899ef" : "currentColor"} opacity={r.active ? 1 : .25} />)}
        </svg>
        {sample.map((t, i) => <div key={i} className="flex h-[21px] items-center gap-1.5 pl-7" style={{ opacity: rows[i].active ? 1 : .45 }}>
          <span className="truncate">{t.prompt}</span>
          {rows[i].version && <span className="ml-auto rounded bg-muted px-1">v{rows[i].version}</span>}
        </div>)}
      </div>
    </div>
  );
}
