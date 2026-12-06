import { LockKeyhole, Users } from "lucide-react";
import type { Collection, FileItem, Kind } from "./library";

export function FolderArt() {
  return <svg width="30" height="25" viewBox="0 0 30 25" aria-hidden>
    <path d="M3 6a3 3 0 0 1 3-3h6l3 3h9a3 3 0 0 1 3 3v10H3Z" fill="#079ddd"/>
    <path d="M1.5 10.5A2.5 2.5 0 0 1 4 8h22a2.4 2.4 0 0 1 2.4 3l-2.1 9a3 3 0 0 1-3 2.2H7a3.2 3.2 0 0 1-3-2.3Z" fill="#33c7ff"/>
  </svg>;
}
export function Access({ shared }: { shared: boolean }) {
  const Icon = shared ? Users : LockKeyhole;
  return <span className="fl-access"><Icon size={12} aria-hidden/>{shared ? "Shared" : "Private"}</span>;
}
export function FolderCard({ folder, open }: { folder: Collection; open: () => void }) {
  return <button className="fl-folder" onClick={open}><FolderArt/><span><b>{folder.name}</b>
    <small><Access shared={folder.shared}/> · {folder.files.length} {folder.files.length === 1 ? "file" : "files"}</small></span></button>;
}

export function Paper({ kind }: { kind: Kind }) {
  const tag = { Document: "DOC", Spreadsheet: "XLS", PDF: "PDF" }[kind];
  return <span className="fl-paper" data-kind={tag} aria-hidden><span className="fl-sheet">
    {kind === "PDF" && <i className="fl-sheet-image"/>}
    {Array.from({length: kind === "PDF" ? 3 : 5}, (_,i) => <i key={i} className="fl-sheet-line" />)}
  </span><b>{tag}</b></span>;
}
export function FileCard({ file, open, detail = false }: { file: FileItem; open: () => void; detail?: boolean }) {
  return <button className="fl-file" onClick={open} title={file.name}><span className="fl-frame"><span><Paper kind={file.kind}/></span></span>
    <b>{file.name}</b><small>{file.kind} · {detail ? "Last week" : <>{file.shared ? "Sam Rivera" : "Alex Reed"} · <Access shared={file.shared}/></>}</small></button>;
}
