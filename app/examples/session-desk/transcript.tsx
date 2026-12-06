import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, ChevronRight, Copy, GitPullRequest } from "lucide-react";
import type { Block, Session } from "./sessions";
import { Working } from "./working";

function Reply({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(timer);
  }, [copied]);
  return <div className="sd-reply"><p>{text}</p><div className="sd-message-foot">
    <button aria-label={copied ? "Copied" : "Copy message"} onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); } }}>{copied ? <Check size={12}/> : <Copy size={12}/>}</button><span>just now</span>
  </div></div>;
}

function Disclosure({ block, initial }: { block: Extract<Block, { kind: "edit" | "tool" }>; initial: boolean }) {
  const [open, setOpen] = useState(initial);
  return <div className="sd-tool"><button aria-expanded={open} onClick={() => setOpen(!open)}>
    <span>{block.kind === "edit" ? <>Edited <b>{block.path.split("/").at(-1)}</b> <span className="sd-add">+{block.added}</span> <span className="sd-remove">-{block.removed}</span></> : block.title}</span>
    {open ? <ChevronDown size={12}/> : <ChevronRight size={12}/>}
  </button>{open && (block.kind === "edit" ? <div className="sd-path">{block.path}</div> : <div className="sd-tool-lines">{block.lines.map((line, i) => <div key={i}>{line}</div>)}</div>)}</div>;
}

function Entry({ block, session, sample }: { block: Block; session: Session; sample: boolean }) {
  switch (block.kind) {
    case "prompt": return <div className="sd-bubble">{block.text}</div>;
    case "reply": return <Reply text={block.text}/>;
    case "edit": case "tool": return <Disclosure block={block} initial={sample && block.kind === "edit" && block.path.endsWith("/refunds.test.ts")}/>;
    case "list": return <ul className="sd-list">{block.items.map(s => <li key={s}>{s}</li>)}</ul>;
    case "code": return <pre className="sd-code">{block.text}</pre>;
    case "review": return <div className="sd-review"><GitPullRequest size={15}/><b>#{block.number}</b> {session.repo}<small>{block.state}</small></div>;
    case "preview": return <div className="sd-reply"><p>This is a local demo. Select another session to explore its work.</p></div>;
  }
}

export function Transcript({ session, sample }: { session: Session; sample: boolean }) {
  const scroller = useRef<HTMLDivElement>(null);
  const length = useRef(session.blocks.length);
  useEffect(() => {
    const el = scroller.current;
    if (el && session.blocks.length > length.current) el.scrollTop = el.scrollHeight;
    length.current = session.blocks.length;
  }, [session.blocks.length]);
  return <div ref={scroller} className="sd-scroll"><div className="sd-column">
    {session.repo && <div className="sd-crumb"><b>{session.repo}</b><span>/</span><div>{session.title}</div><ChevronDown size={12}/></div>}
    <div className="sd-blocks">{session.blocks.map((block, i) => <Entry key={i} block={block} session={session} sample={sample}/>)}</div>
    {session.working && <Working/>}
  </div></div>;
}
