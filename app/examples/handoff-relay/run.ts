export type Tool = "Intercom" | "Linear" | "Google Drive" | "Notion" | "Slack";

export const agents = [
  { name: "Triage", role: "Router", model: "Haiku 5.5", doing: "sorting feedback", pixels: "000101111" },
  { name: "Researcher", role: "Analyst", model: "Opus 5.5", doing: "finding evidence", pixels: "111111101" },
  { name: "Writer", role: "Author", model: "GPT-5", doing: "writing the brief", pixels: "111000111" },
  { name: "Reviewer", role: "Approver", model: "Gemini Pro", doing: "checking the brief", pixels: "101010101" },
];

type Event = { at: number; agent: number; cost: number } & (
  | { kind: "step"; text: string; tool?: Tool }
  | { kind: "handoff"; to: number; note: string }
  | { kind: "approved"; note: string }
);

export const task = "Trace setup friction in recent support tickets";
export const events: Event[] = [
  { at: 0, agent: 0, kind: "step", text: "Feedback received in Intercom", tool: "Intercom", cost: .002 },
  { at: 500, agent: 0, kind: "step", text: "reading the request", cost: .002 },
  { at: 900, agent: 0, kind: "step", text: "scope: first-run setup", cost: .002 },
  { at: 1400, agent: 0, kind: "step", text: "selecting the research lane", tool: "Linear", cost: .003 },
  { at: 1800, agent: 0, kind: "handoff", to: 1, note: "research brief ready", cost: .001 },
  { at: 3000, agent: 1, kind: "step", text: "searching the support inbox", tool: "Intercom", cost: .04 },
  { at: 3500, agent: 1, kind: "step", text: "186 conversations found", tool: "Intercom", cost: .04 },
  { at: 4100, agent: 1, kind: "step", text: "grouping setup blockers", cost: .04 },
  { at: 4600, agent: 1, kind: "step", text: "selecting supporting evidence", tool: "Google Drive", cost: .03 },
  { at: 5100, agent: 1, kind: "handoff", to: 2, note: "5 references attached", cost: .04 },
  { at: 5900, agent: 2, kind: "step", text: "mapping the brief", tool: "Notion", cost: .02 },
  { at: 6600, agent: 2, kind: "step", text: "writing three findings", tool: "Notion", cost: .03 },
  { at: 7100, agent: 2, kind: "step", text: "linking ticket evidence", tool: "Google Drive", cost: .02 },
  { at: 7600, agent: 2, kind: "step", text: "saving the first draft", tool: "Notion", cost: .02 },
  { at: 8000, agent: 2, kind: "handoff", to: 3, note: "brief ready to review", cost: .02 },
  { at: 9100, agent: 3, kind: "step", text: "validating references", cost: .02 },
  { at: 9600, agent: 3, kind: "step", text: "review checklist complete", tool: "Linear", cost: .01 },
  { at: 10000, agent: 3, kind: "step", text: "sharing in #product-feedback", tool: "Slack", cost: .01 },
  { at: 10500, agent: 3, kind: "approved", note: "brief signed off", cost: .02 },
];

export const duration = events[events.length - 1].at;
export const seconds = (ms: number) => (ms / 1000).toFixed(1) + "s";
export const money = (cost: number) => cost < .01 ? "<$0.01" : "$" + cost.toFixed(2);

export function frame(now: number) {
  const log = events.filter(e => e.at <= now);
  const transfers = log.filter(e => e.kind === "handoff");
  const owner = transfers.at(-1)?.to ?? 0;
  const done = now >= duration;
  return { log, transfers, owner, done, cost: log.reduce((sum, e) => sum + e.cost, 0) };
}
