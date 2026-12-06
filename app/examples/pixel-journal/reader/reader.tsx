import { PixelGlyph } from "../glyphs";
import { Navigation } from "../navigation";
import { CopyButton, ReadingGuide, Related } from "./controls";
import { canonical, lead, sections, story, type Block } from "./guide";
import { ReaderFooter } from "./footer";
import "../journal.css";
import "./reader.css";

function inline(text: string) {
  return text.split(/(\/(?:code-review|steward|ship)\b)/g).map((part,i) => part.startsWith("/") ? <code key={i}>{part}</code> : part);
}

function Passage({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{inline(block)}</p>;
  switch (block.kind) {
    case "heading": {
      const Tag = block.level === 2 ? "h2" : block.level === 3 ? "h3" : "h4";
      return <Tag id={block.id}>{inline(block.title)}</Tag>;
    }
    case "code": return <div className="jr-code"><div><span>Code <small>{block.lang}</small></span><CopyButton value={block.text}/></div><pre><code>{block.text.split("\n").map((line,i) => {
      const colon = block.lang === "YAML" ? line.indexOf(":") : -1;
      return <span key={i}>{i > 0 && "\n"}{colon < 0 ? line : <><b>{line.slice(0,colon+1)}</b>{line.slice(colon+1)}</>}</span>;
    })}</code></pre></div>;
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return <Tag>{block.items.map(t => <li key={t}>{inline(t)}</li>)}</Tag>;
    }
    case "table": return <div className="jr-table"><table><thead><tr>{block.columns.map(s => <th scope="col" key={s}>{s}</th>)}</tr></thead><tbody>{block.rows.map(row => <tr key={row[0]}>{row.map((s,i) => <td key={i}>{inline(s)}</td>)}</tr>)}</tbody></table></div>;
  }
}

export default function Reader() {
  return <div className="pj-shell jr-shell"><div className="pj-scroll jr-scroll"><div className="jr-top-progress" aria-hidden="true"/>
    <Navigation homeHref="../../"/>
    <main className="jr-wrap"><header className="jr-hero"><div className="jr-headings"><div className="jr-icon"><PixelGlyph name={story.glyph}/></div><span className="jr-category">{story.topic}</span>
      <h1>{story.title}</h1><p className="jr-lead">{lead}</p><dl className="jr-meta">{[["Author",story.author],["Category",story.topic],["Published",story.date],["Reading time",`${story.minutes} min`]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div></header><div className="jr-grid"><ReadingGuide/><article className="jr-body" aria-label={story.title}>{sections.map((blocks,i) => <section key={i}>{blocks.map((block,j) => <Passage key={j} block={block}/>)}{i === sections.length-1 && <p><a href={canonical}>Read Addy Osmani’s original guide ↗</a></p>}</section>)}</article></div><Related/></main><ReaderFooter/>
  </div></div>;
}
