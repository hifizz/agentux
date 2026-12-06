"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronRight, Circle, Folder, FolderOpen, Grid2X2, Moon, PanelLeft, Search, SquarePen, Sun, X } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/base/popover";
import type { Collection } from "./library";

export function Sidebar({ folders, current, toggle, go, search, news, integrations }: {
  folders: Collection[]; current: string | null; toggle: () => void; go: (folder: string | null) => void;
  search: () => void; news: () => void; integrations: () => void;
}) {
  const [notices, setNotices] = useState(["Shared collections", "File templates"]);
  const [guide, setGuide] = useState(false), [done,setDone] = useState<string[]>(["Name your workspace"]);
  const {setTheme} = useTheme();
  const tasks = ["Name your workspace", "Invite your teammates", "Connect your first app", "Create a folder", "Start a chat", "Upload a file", "Add a profile photo", "Choose notifications"];
  const progress = Math.round(done.length / tasks.length * 100);
  return <aside className="fl-nav" aria-label="Workspace sidebar"><div className="fl-nav-head">
    <Popover><PopoverTrigger className="fl-identity" aria-label="Studio workspace"><span>S</span><b>Studio</b><ChevronDown size={12}/></PopoverTrigger>
      <PopoverContent side="bottom" className="p-3 text-xs"><b>Studio workspace</b><p className="mt-1 text-muted-foreground">Personal workspace · {folders.length} projects</p></PopoverContent></Popover>
    <button className="fl-nav-toggle" onClick={toggle} aria-label="Toggle sidebar"><PanelLeft size={16}/></button></div>
    <button className="fl-nav-search" onClick={search} aria-label="Search workspace"><Search size={16}/><span>Search…</span><kbd>⌘K</kbd></button>
    <nav><Link href="/examples/chat-composer/" title="New chat"><SquarePen/><span>New chat</span></Link><button onClick={()=>go(null)} aria-current={!current ? "page" : undefined} title="Folders"><Folder/><span>Folders</span></button><button onClick={integrations} title="Integrations"><Grid2X2/><span>Integrations</span></button>
      <p>Projects</p>{folders.map(f=><button key={f.name} onClick={()=>go(f.name)} aria-current={current===f.name ? "page" : undefined} title={f.name}><FolderOpen/><span>{f.name}</span></button>)}</nav>
    <div className="fl-foot">{notices.length > 0 && <div className="fl-news" data-stack={notices.length>1}><div><small>New in Studio</small><button aria-label="Dismiss announcement" onClick={()=>setNotices(notices.slice(1))}><X size={12}/></button></div><b>{notices[0]}</b><button onClick={news}>Full changelog <ChevronRight size={13}/></button></div>}
      <div className="fl-guide"><button onClick={()=>setGuide(!guide)} aria-expanded={guide}><b>Getting started</b><ChevronRight size={13}/></button>{guide ? <div className="fl-checklist">{tasks.map(task=><button key={task} aria-pressed={done.includes(task)} onClick={()=>setDone(done.includes(task) ? done.filter(t=>t!==task) : [...done,task])}>{done.includes(task)?<Check size={13}/>:<Circle size={13}/>} {task}</button>)}</div>:<><small>{progress}% done · <em>{progress===100 ? "Complete!" : "Great start!"}</em></small><div className="fl-progress"><i style={{width:`${progress}%`}}/></div></>}</div>
      <Popover><PopoverTrigger className="fl-profile" aria-label="Alex Reed profile"><i>AR</i><span>Alex Reed</span><ChevronDown size={13}/></PopoverTrigger><PopoverContent side="top" className="grid w-48 gap-1 p-2 text-xs"><b className="p-2">Alex Reed</b><span className="px-2 text-muted-foreground">Appearance</span>{[Sun,Moon].map((Icon,i)=><button key={i} className="flex items-center gap-2 rounded p-2 hover:bg-muted" onClick={()=>setTheme(i?"dark":"light")}><Icon size={14}/>{i?"Dark":"Light"} mode</button>)}</PopoverContent></Popover>
    </div></aside>;
}
