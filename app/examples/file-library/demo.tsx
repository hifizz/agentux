"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, FilePlus, FolderOpen, Link2, PanelLeft, Upload, X } from "lucide-react";
import { CommandMenu } from "../_command-menu/command-menu";
import { FileCard, FolderArt, Paper } from "./cards";
import { collections, templates, untitled, type FileItem, type Scene } from "./library";
import { Overview } from "./overview";
import { Sidebar } from "./sidebar";
import "./library.css";

type Overlay = "search" | "learn" | "news" | "integrations" | FileItem;

function Dialog({ label, close, children }: { label: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = ref.current; el?.showModal(); return () => el?.close(); }, []);
  return <dialog ref={ref} className="fl-dialog" aria-label={label} onCancel={close} onClick={e=>{if(e.target === e.currentTarget) close();}}><div>{children}</div></dialog>;
}
function Workspace({ scene, choose }: {scene: Scene; choose: (s: Scene) => void}) {
  const [folders, setFolders] = useState(scene === "Empty" ? [] : collections), [files,setFiles] = useState(scene === "Empty" ? [] : templates);
  const [current, setCurrent] = useState<string | null>(null), [overlay,show] = useState<Overlay | null>(null);
  const [query,setQuery] = useState(""), [filter,setFilter] = useState({ text:"", revision:0 });
  const [collapsed, setCollapsed] = useState(false), [drawer,setDrawer] = useState(false), [width,setWidth] = useState(272);
  const [dragging,setDragging] = useState(false);
  const host = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  const folder = folders.find(f=>f.name===current);
  function close() { show(null); setQuery(""); }
  function go(name: string | null) { setCurrent(name); setDrawer(false); close(); }
  function addFolder() { setFolders(items=>[...items,{name:untitled("Untitled folder",items),shared:false,files:[]}]); }
  function addTemplate() { setFiles(items=>[...items,{name:untitled("Untitled",items),kind:"Document",shared:false}]); }
  function toggle() { if ((host.current?.clientWidth ?? 0)<=900) setDrawer(v=>!v); else setCollapsed(v=>!v); }
  function resize(n: number) { setWidth(Math.min(380,Math.max(192,n))); }
  useEffect(()=>{
    function key(e: KeyboardEvent) {
      if (e.target instanceof Node && e.target !== document.body && !host.current?.contains(e.target)) return;
      if ((e.metaKey || e.ctrlKey) && e.key?.toLowerCase() === "k") {
        e.preventDefault();
        e.stopImmediatePropagation();
        setQuery("");
        show(v => v === "search" ? null : "search");
      } else if (e.key === "Escape") setDrawer(false);
    }
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  },[]);
  return <div ref={host} className="fl-shell" data-smallrail={collapsed} data-drawer={drawer} data-resizing={dragging} style={{"--fl-width":`${width}px`} as CSSProperties}>
    <div className="fl-body"><Sidebar folders={folders} current={current} go={go} toggle={toggle} search={()=>show("search")} news={()=>show("news")} integrations={()=>show("integrations")}/>
      {drawer && <button className="fl-scrim" aria-label="Close sidebar" onClick={()=>setDrawer(false)}/>}
      <div role="separator" aria-label="Resize sidebar" aria-orientation="vertical" aria-valuemin={192} aria-valuemax={380} aria-valuenow={width} tabIndex={collapsed?-1:0} className="fl-resize"
        onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);}} onLostPointerCapture={()=>setDragging(false)}
        onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)) resize(e.clientX-(host.current?.getBoundingClientRect().left??0));}}
        onKeyDown={e=>{if(e.key==="ArrowLeft" || e.key==="ArrowRight"){e.preventDefault();resize(width+(e.key==="ArrowLeft"?-12:12));}}}/>
      <div className="fl-panel"><button className="fl-mobile-toggle" onClick={toggle} aria-label="Open sidebar"><PanelLeft size={16}/></button><div className="fl-page">
        {folder ? <><button className="fl-back" onClick={()=>go(null)}><ArrowLeft size={14}/> Files</button><div className="fl-detail-head"><FolderArt/><h1>{folder.name}</h1><button className="fl-tool" aria-pressed={folder.shared} onClick={()=>setFolders(items=>items.map(f=>f===folder?{...f,shared:!f.shared}:f))}><Link2 size={14}/>{folder.shared?"Shared":"Share"}</button><button className="fl-add" data-primary="true" onClick={()=>input.current?.click()}><Upload size={14}/>Upload files</button></div>
          <input hidden ref={input} type="file" multiple onChange={e=>{const selected=Array.from(e.target.files??[]);setFolders(items=>items.map(f=>{if(f!==folder)return f;const next=[...f.files];for(const file of selected)next.push({name:untitled(file.name,next),kind:/\.pdf$/i.test(file.name)?"PDF":/\.(csv|xlsx?)$/i.test(file.name)?"Spreadsheet":"Document",shared:f.shared});return {...f,files:next};}));e.target.value="";}}/>
          <div className="fl-files">{folder.files.map(f=><FileCard key={f.name} file={f} detail open={()=>show(f)}/>)}</div>{!folder.files.length && <p className="fl-blank">No files in this folder yet.</p>}</> :
          <Overview key={filter.revision} initialSearch={filter.text} folders={folders} files={files} openFolder={f=>go(f.name)} openFile={show} loading={scene==="Loading"} createFolder={addFolder} addTemplate={addTemplate} learn={()=>show("learn")}/>}
      </div></div></div>
    <footer className="fl-scenes"><div role="group" aria-label="Demo state">{(["Data","Loading","Empty"] as const).map(s=><button key={s} aria-pressed={s===scene} onClick={()=>choose(s)}>{s}</button>)}</div></footer>
    {overlay && <Dialog label={typeof overlay==="string"?overlay:overlay.name} close={close}>{overlay==="search" ? <CommandMenu query={query} onQueryChange={setQuery} labels={{askName:"Search this workspace for", assistantLabel:"Search"}} groups={[
      {id:"general",label:"General",items:[{id:"create",name:"Create folder",icon:<FolderOpen size={16}/>},{id:"template",name:"Add template",icon:<FilePlus size={16}/>} ]},
      {id:"go",label:"Go to",items:[{id:"home",name:"Folders"},...folders.map(f=>({id:f.name,name:f.name,icon:<FolderOpen size={16}/>}))]},
      {id:"templates",label:"File templates",items:files.map(f=>({id:`file:${f.name}`,name:f.name,hint:f.kind}))}
    ]} onRun={item=>{if(item.id==="ask"){
      const match = (name: string) => name.toLowerCase() === query.trim().toLowerCase();
      const project = folders.find(f=>match(f.name)), file = files.find(f=>match(f.name));
      if(project) go(project.name);
      else if(file) { setQuery(""); show(file); }
      else { setFilter(f=>({text:query.trim(),revision:f.revision+1}));go(null); }
    }else if(item.id==="create"){go(null);addFolder();}else if(item.id==="template"){go(null);addTemplate();}else if(item.id.startsWith("file:")){setQuery("");show(files.find(f=>`file:${f.name}`===item.id)??null);}else if(folders.some(f=>f.name===item.id))go(item.id);else go(null);}}/> : <div className="fl-info"><button aria-label="Close" onClick={close}><X size={16}/></button>{typeof overlay!=="string" ? <><div className="fl-file-preview"><Paper kind={overlay.kind}/></div><h3>{overlay.name}</h3><p>{overlay.kind} · {overlay.shared?"Shared":"Private"}</p></> : <><h3>{{learn:"Your file library",news:"Workspace updates",integrations:"Integrations"}[overlay]}</h3><p>{{learn:"Organize files in project folders. Use templates for documents you create regularly.",news:"Shared folders and reusable file templates are now available in your workspace.",integrations:"This demo uses local sample files. No external accounts are connected."}[overlay]}</p></>}</div>}</Dialog>}
  </div>;
}
export default function FileLibrary() {
  const [scene,setScene] = useState<Scene>("Data");
  return <Workspace key={scene} scene={scene} choose={setScene}/>;
}
