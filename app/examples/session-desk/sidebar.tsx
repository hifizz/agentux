import { useState } from "react";
import { Archive, ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, Ellipsis, Mail, PanelLeft, Pencil, Pin, Plus, Settings, Trash2 } from "lucide-react";
import { DeskMenu } from "./menu";
import { Mark } from "./marks";
import type { Group, Session } from "./sessions";

const groups: Group[] = ["Pinned", "Scheduled", "Recents"];

export function TrafficBar({ toggle, expanded }: { toggle: () => void; expanded: boolean }) {
  return <div className="sd-traffic"><div className="sd-lights" aria-hidden="true"><i/><i/><i/></div>
    <button onClick={toggle} aria-controls="sd-sidebar" aria-expanded={expanded} aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}><PanelLeft size={14}/></button>
    <button disabled aria-label="Back"><ArrowLeft size={14}/></button><button disabled aria-label="Forward"><ArrowRight size={14}/></button>
  </div>;
}

type Props = {
  items: Session[];
  active: string;
  select: (id: string) => void;
  create: () => void;
  change: (id: string, patch: Partial<Pick<Session, "group" | "title" | "unread">>) => void;
  remove: (id: string) => void;
};

export function Sidebar({ items, active, select, create, change, remove }: Props) {
  const [editing, setEditing] = useState("");
  return <aside className="sd-side" id="sd-sidebar" aria-label="Sessions">
    <div className="sd-switch"><button disabled aria-label="Home"><Mark name="home"/></button><button aria-label="Code" disabled className="sd-current"><Mark name="code"/></button></div>
    <nav className="sd-nav" aria-label="Workspace"><button onClick={create}><span><i><Plus size={12}/></i></span>New</button>
      <button disabled><span><Mark name="projects"/></span>Projects <small>New</small></button>
      <button disabled><span><Mark name="artifacts"/></span>Artifacts</button><button disabled><span><Mark name="customize"/></span>Customize</button>
      <button disabled className="sd-dim"><span><ChevronDown size={14}/></span>More</button>
    </nav>
    <div className="sd-sessions">{groups.map(group => { const rows = items.filter(s => s.group === group); return rows.length > 0 && <section key={group}><h3>{group}</h3>{rows.map(s => <div className="sd-row" key={s.id} data-active={s.id === active || undefined}>
      {editing === s.id ? <form onSubmit={e => { e.preventDefault(); const name = new FormData(e.currentTarget).get("title"); if (typeof name === "string" && name.trim()) change(s.id, { title: name.trim() }); setEditing(""); }}><input aria-label="Session name" name="title" defaultValue={s.title} autoFocus onFocus={e => e.target.select()} onKeyDown={e => { if (e.key === "Escape") setEditing(""); }}/><button aria-label="Save session name"><Check size={12}/></button></form> : <>
        <button className="sd-select" onClick={() => { setEditing(""); select(s.id); }} aria-current={s.id === active ? "true" : undefined}><span className="sd-status">{s.group === "Pinned" ? <Mark name="pinned"/> : s.group === "Scheduled" ? <Clock3 size={13}/> : <i data-state={s.unread ? "unread" : s.working ? "working" : "read"}/>}</span><span className="sd-name">{s.title}</span></button>
        <DeskMenu label={"Options for "+s.title} className="sd-options" align="end" choices={[
          { label: group === "Pinned" ? "Unpin" : "Pin", key: "P", icon: <Pin/>, act: () => change(s.id, {group: group === "Pinned" ? "Recents" : "Pinned"}) },
          { label: s.unread ? "Mark as read" : "Mark as unread", key: "U", icon: s.unread ? <Check/> : <Mail/>, act: () => change(s.id, {unread: !s.unread}) },
          { label: "Rename", key: "R", icon: <Pencil/>, act: () => setEditing(s.id) },
          { label: "Archive", key: "A", icon: <Archive/>, act: () => remove(s.id) },
          { label: "Delete", key: "D", icon: <Trash2/>, act: () => remove(s.id) },
        ]}><Ellipsis size={14}/></DeskMenu>
      </>}
    </div>)}</section>; })}</div>
    <div className="sd-profile"><span className="sd-avatar"/>Susan Sample <ChevronDown size={12}/><Settings size={14} className="sd-settings"/></div>
  </aside>;
}
