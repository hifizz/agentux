import { Illustration } from "./illustrations";
import type { Resource } from "./resources";

type Mark = Resource["type"] | "expand" | "close" | "search" | "code" | "enterprise" | "more" | "arrow" | "product";

export function Icon({ name, size = 16 }: { name: Mark; size?: number }) {
  const shapes = {
    Article: <><path d="M4 1.5h7.6L16.5 6v12a.8.8 0 0 1-.8.8H4a.8.8 0 0 1-.8-.8V2.3a.8.8 0 0 1 .8-.8Z"/><path d="M11.2 1.9V6h4.6M5.7 11.3l1.9-1.6 1.8 1.6 1.7-1.6 2 1.2m-7.4 3.4 1.9-1.6 1.8 1.6 1.7-1.5 2 1.2"/></>,
    Guide: <path d="M1.8 3.8q4.5-1.6 8.2 1 3.7-2.6 8.2-1v12.6q-4.4-1.6-8.2.8-3.8-2.4-8.2-.8zm8.2 1v12"/>,
    Video: <><circle cx="10" cy="10" r="8"/><path d="m8.4 6.5 5 3.5-5 3.4z"/></>,
    Webinar: <><rect x="1.7" y="4.5" width="10.8" height="11" rx="1.5"/><path d="m13 8.4 5-2.9v9l-5-2.9"/></>,
    expand: <path d="M12 3.3h4.7V8m0-4.7-5.6 5.6M8 16.7H3.3V12m0 4.7 5.6-5.6"/>,
    close: <path d="m4.5 4.5 11 11m0-11-11 11"/>,
    search: <><circle cx="8.4" cy="8.4" r="7.5"/><path d="m14 14 5.1 5.1"/></>,
    code: <path d="m5 5-4.1 5L5 14.5m10-9.4 4 4.9-4 4.5M11.4 2 8.7 18"/>,
    enterprise: <path d="M2 18V4l10-2v16H2zm10-10 6 2v8h-6M5 7l4-1M5 10l4-1m-4 4 4-1m-3 5v-3h2v3"/>,
    more: <><circle cx="10" cy="10" r="9"/><path d="M5.5 10h9M10 5.5v9"/></>,
    arrow: <path d="M2.5 10h15M11 3.5l6.6 6.5-6.6 6.5"/>,
    product: <path d="m10 1 7.5 3v5c0 4.7-3.2 7.6-7.5 10-4.3-2.4-7.5-5.3-7.5-10V4z"/>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>;
}

function Product({ label }: { label: string }) {
  return <span className="ra-tag"><Icon name={label.endsWith("Code") ? "code" : label.endsWith("Enterprise") ? "enterprise" : "product"}/>{label}</span>;
}

export function ResourceCard({ item }: { item: Resource }) {
  const [first, ...more] = item.products;
  return <a href={item.href} draggable={false} className="ra-card" data-art={item.art} data-tall={item.tall || undefined} data-tint={item.tint}>
    {item.art && <div className="ra-plate"><Illustration art={item.art}/></div>}
    <div className="ra-card-main">
      <div className="ra-meta"><span className="ra-tag"><Icon name={item.type}/>{item.type}</span><span>{item.meta}</span></div>
      <div className="ra-copy">
        <h3>{item.title}</h3>
        {first && <div className="ra-tags"><Product label={first}/>{more.length > 0 && <span className="ra-more"><Icon name="more"/>{more.length} more<span className="ra-tip">{more.map(p => <Product key={p} label={p}/>)}</span></span>}</div>}
      </div>
    </div>
  </a>;
}
