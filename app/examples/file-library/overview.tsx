"use client";

import { useState, type ReactNode } from "react";
import { ArrowDownUp, ChevronDown, FileText, Folder, Funnel, Grid2X2, List, Plus, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/base/popover";
import { FileCard, FolderCard } from "./cards";
import { kinds, visible, type Collection, type FileItem, type Kind } from "./library";

function Controls({ label, options, tab, setTab, query, search, reverse, sort, add, children, before }: {
  label: string; options: string[]; tab: string; setTab: (s: string) => void; query: string; search: (s: string) => void;
  reverse: boolean; sort: () => void; add: () => void; children?: ReactNode; before?: ReactNode;
}) {
  const subject = label === "Create folder" ? "folders" : "templates";
  return <div className="fl-toolbar"><div className="fl-tabs" role="group" aria-label={`${subject} visibility`}>
    {options.map(v => <button key={v} aria-pressed={v === tab} onClick={() => setTab(v)}>{v}</button>)}
  </div><div className="fl-tools">{before}<button className="fl-tool" title={reverse ? "Sort A to Z" : "Sort Z to A"} aria-label={`Reverse ${subject} sort order`} aria-pressed={reverse} onClick={sort}><ArrowDownUp size={15}/></button>{children}
    <label className="fl-search"><Search size={15}/><input type="search" aria-label={`Search ${subject}`} placeholder={`Search ${subject}…`} value={query} onChange={e => search(e.target.value)}/></label>
    <button className="fl-add" data-primary={subject === "folders"} onClick={add}><Plus size={14}/>{label}</button>
  </div></div>;
}
function Blank({ folder, filtered, query, add }: {folder?: boolean; filtered: boolean; query: string; add: () => void}) {
  const Icon = folder ? Folder : FileText, name = folder ? "folders" : "templates";
  return <div className="fl-blank"><Icon size={24}/><b>No {name} {filtered ? "found" : "yet"}</b>
    <p>{filtered ? query ? `Nothing matches “${query}”.` : "No items match these filters." : folder ? "Keep related files together in a folder." : "Save a document your team can start from again."}</p>
    {!filtered && <button className="fl-add" onClick={add}><Plus size={14}/>{folder ? "New folder" : "Add template"}</button>}</div>;
}
export function Overview({folders, files, loading, initialSearch, openFolder, openFile, createFolder, addTemplate, learn}: {
  folders: Collection[]; files: FileItem[]; loading: boolean; initialSearch: string; openFolder: (f: Collection) => void; openFile: (f: FileItem) => void;
  createFolder: () => void; addTemplate: () => void; learn: () => void;
}) {
  const [folderTab, setFolderTab] = useState("All"), [fileTab, setFileTab] = useState("All");
  const [fq, setFq] = useState(initialSearch), [tq, setTq] = useState(initialSearch);
  const [fr, setFr] = useState(false), [tr, setTr] = useState(false);
  const [list, setList] = useState(false), [types, setTypes] = useState<Kind[]>([]);
  const matches = visible(folders.filter(f => folderTab === "All" || f.shared === (folderTab === "Shared")), fq, fr);
  const cards = visible(files.filter(f => (fileTab === "All" || f.shared === (fileTab === "Shared with me")) && (!types.length || types.includes(f.kind))), tq, tr);
  function addFolder() { setFq(""); setFolderTab("All"); createFolder(); }
  function addFile() { setTq(""); setTypes([]); setFileTab("All"); addTemplate(); }
  return <><h1>Files</h1><p className="fl-sub">Browse files used in chats and manage the ones you keep in folders. <button onClick={learn}>Learn more</button></p>
    <section><h2>Folders {!loading && <span>{matches.length}</span>}</h2>
      <Controls label="Create folder" options={["All","Shared","Private"]} tab={folderTab} setTab={setFolderTab} query={fq} search={setFq} reverse={fr} sort={() => setFr(!fr)} add={addFolder}>
        <div className="fl-switch" aria-label="Folder view" role="group">{[Grid2X2,List].map((Icon,i) => <button key={i} aria-label={i ? "List" : "Grid"} aria-pressed={list === !!i} onClick={() => setList(!!i)}><Icon size={15}/></button>)}</div>
      </Controls>
      {loading || matches.length ? <div className="fl-folders" data-list={list}>{loading ? Array.from({length:4},(_,i)=><div className="fl-folder fl-placeholder" key={i}><i/><span><i/><i/></span></div>) : matches.map(f => <FolderCard key={f.name} folder={f} open={() => openFolder(f)}/>)}</div> : <Blank folder filtered={!!folders.length} query={fq} add={addFolder}/>}
    </section>
    <section><h2>File templates {!loading && <span>{cards.length}</span>}</h2>
      <Controls label="Add template" options={["All","Mine","Shared with me"]} tab={fileTab} setTab={setFileTab} query={tq} search={setTq} reverse={tr} sort={() => setTr(!tr)} add={addFile} before={<Popover><PopoverTrigger className="fl-tool"><Funnel size={14}/> Type {types.length || ""}<ChevronDown size={12}/></PopoverTrigger><PopoverContent side="bottom" className="w-48 p-2 text-xs"><div className="flex justify-between p-2"><b>Type</b><button onClick={() => setTypes([])}>Clear all</button></div>{kinds.map(k => <label key={k} className="flex cursor-pointer items-center gap-2 rounded-md p-2 hover:bg-muted"><input type="checkbox" checked={types.includes(k)} onChange={() => setTypes(types.includes(k) ? types.filter(v=>v!==k) : [...types,k])}/>{k}</label>)}</PopoverContent></Popover>}/>
      {loading || cards.length ? <div className="fl-files">{loading ? Array.from({length:4},(_,i)=><div className="fl-placeholder fl-sk-file" key={i}><i/><i/><i/></div>) : cards.map(f => <FileCard key={f.name} file={f} open={() => openFile(f)}/>)}</div> : <Blank filtered={!!files.length} query={tq} add={addFile}/>}
    </section></>;
}
