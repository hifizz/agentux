import type { ReactNode } from "react";
import type { Status } from "./run";

export function Details({ id, place, icon, title, subtitle, badge, tone, quote, rows }: {
  id: string; place: "above" | "below" | "start" | "end"; icon: ReactNode; title: string; subtitle: string;
  badge?: string; tone?: Status; quote?: string; rows: [string, string][];
}) {
  return <div className="fc-tip" role="tooltip" id={id} data-place={place}>
    <div className="fc-tip-head"><span className="fc-tip-logo">{icon}</span><div className="fc-tip-who"><strong>{title}</strong><small>{subtitle}</small></div>
      {badge && <span className="fc-badge" data-status={tone}>{badge}</span>}
    </div>
    {quote && <div className="fc-quote"><span>{quote}</span></div>}
    <dl>{rows.map(([label,value]) => <div key={label}><dt>{label}</dt><dd data-error={label === "Why" || undefined}>{value}</dd></div>)}</dl>
  </div>;
}
