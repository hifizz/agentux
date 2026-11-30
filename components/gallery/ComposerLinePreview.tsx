import { AudioLines, Mic, Plus } from "lucide-react";

export default function ComposerLinePreview() {
  return (
    <div className="flex w-[min(80%,22rem)] translate-y-2 items-center gap-2 rounded-full border border-foreground/10 bg-card p-2 shadow-[0_20px_65px_-18px_#ee620d50] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-foreground/[0.06] text-muted-foreground">
        <Plus size={15} />
      </span>
      <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground/70">Message</span>
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-foreground/[0.06] text-muted-foreground">
        <Mic size={14} />
      </span>
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ee620d] text-white">
        <AudioLines size={15} />
      </span>
    </div>
  );
}
