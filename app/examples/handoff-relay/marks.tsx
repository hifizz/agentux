import { IntercomMark, LinearMark, NotionMark, SlackMark } from "../_shared/ui/icons";
import { agents, type Tool } from "./run";

function GoogleDriveMark() {
  return <svg viewBox="0 0 24 24" fill="#1fa463" aria-hidden="true"><polygon points="8.3,2 16,2 23.5,15 15.8,15" /><polygon points="7,3.4 10.9,10.1 4,22 0.2,15.4" /><polygon points="9,16.5 23.4,16.5 20.1,22.3 5.6,22.3" /></svg>;
}

const tools = { Intercom: IntercomMark, Linear: LinearMark, "Google Drive": GoogleDriveMark, Notion: NotionMark, Slack: SlackMark };

export function Pixels({ agent, busy = false }: { agent: number; busy?: boolean }) {
  return <span className="hr-pixels" data-busy={busy || undefined} aria-hidden>{Array.from(agents[agent].pixels, (bit, i) =>
    <i key={i} data-lit={bit === "1" || undefined} style={{ animationDelay: (Math.floor(i / 3) + i % 3) * 120 + "ms" }} />
  )}</span>;
}

export function ToolTile({ tool }: { tool: Tool }) {
  const Mark = tools[tool];
  return <span className="hr-icon" data-tool={tool} aria-label={tool} title={tool}><Mark /></span>;
}
