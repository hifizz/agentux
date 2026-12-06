import { FolderArt, Paper } from "@/app/examples/file-library/cards";
import { templates } from "@/app/examples/file-library/library";
import "@/app/examples/file-library/library.css";

export function FileLibraryPreview() {
  return <div aria-hidden className="fl-shell pointer-events-none max-h-48 max-w-[82%] rounded-xl border border-foreground/10 shadow-sm">
    <div className="grid h-full grid-cols-[18%_1fr]"><div className="space-y-2 p-2">{[0,1,2,3,4].map(i=><div key={i} className="h-1 rounded bg-foreground/15"/>)}</div>
    <div className="m-1 min-w-0 rounded-lg bg-card p-2"><b>Files</b><div className="my-2 flex gap-2">{[0,1,2].map(i=><FolderArt key={i}/>)}</div>
    <div className="grid grid-cols-3 gap-1">{templates.slice(0,3).map(t=><div key={t.name} className="grid h-16 place-items-center overflow-hidden rounded bg-muted"><span className="scale-50"><Paper kind={t.kind}/></span></div>)}</div></div></div></div>;
}
