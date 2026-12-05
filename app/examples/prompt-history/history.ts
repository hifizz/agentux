export type Turn = {
  prompt: string;
  parent: number | null;
  files: string[];
  cents: number;
};

const doc = "field-notes.docx";
const sheet = "schedule.xlsx";

export const sample: Turn[] = [
  { prompt: "Draft a welcome note for the field team", parent: null, files: ["Field guide/", doc, sheet], cents: 4 },
  { prompt: "Trim the introduction", parent: 0, files: [doc], cents: 2 },
  { prompt: "Mention the orientation session", parent: 1, files: [doc, sheet], cents: 2 },
  { prompt: "Give it a warmer tone", parent: 0, files: [doc, "Header.fig"], cents: 3 },
  { prompt: "Fit it into one paragraph", parent: 3, files: [doc], cents: 2 },
  { prompt: "Add a note about the schedule", parent: 3, files: ["schedule.pdf", doc, "Briefing.pptx"], cents: 2 },
];

export function branches(turns: Turn[], head: number) {
  const active = new Set<number>();
  for (let i: number | null = head; i !== null; i = turns[i].parent) active.add(i);

  const children = new Map<number | null, number>();
  const lanes: number[] = [];
  let versions = 1;
  const rows = turns.map(({ parent }, i) => {
    let lane = parent === null ? 0 : lanes[parent];
    const fork = children.has(parent);
    if (fork) {
      const occupied = lanes.slice((parent ?? -1) + 1);
      lane = 0;
      while (occupied.includes(lane)) lane++;
    }
    lanes.push(lane);
    children.set(parent, i);
    const x = 22 + 14 * lane;
    const y = 15 + 30 * i;
    let edge;
    if (parent !== null) {
      const px = 22 + 14 * lanes[parent];
      const py = 15 + 30 * parent;
      edge = px === x ? `M${x} ${py}V${y}` : `M${px} ${py}C${px} ${py+15} ${x} ${py+12} ${x} ${py+25.5}V${y}`;
    }
    return { x, y, edge, active: active.has(i), version: fork ? ++versions : null };
  });
  function tip(i: number) {
    let child = children.get(i);
    while (child !== undefined) {
      i = child;
      child = children.get(i);
    }
    return i;
  }
  return { rows, versions, tip, gutter: 38 + 14 * Math.max(0, ...lanes) };
}

export type HistoryState = {
  turns: Turn[];
  head: number;
  writing: number | null;
  draft: { row: number; text: string } | null;
};

export const period = 10200;
export function frame(ms: number): HistoryState {
  const length = ms < 1200 ? 3 : ms < 3000 ? 4 : ms < 6000 ? 5 : 6;
  const edit = ms < 1200 ? 1 : ms >= 4200 && ms < 6000 ? 4 : null;
  const elapsed = ms - (edit === 4 ? 4200 : 0);
  const next = edit === 1 ? sample[3] : sample[5];
  return {
    turns: sample.slice(0, length),
    head: length - 1,
    writing: ms >= 1200 && ms < 2400 ? 3 : ms >= 3000 && ms < 4200 ? 4 : ms >= 6000 && ms < 7200 ? 5 : null,
    draft: edit === null ? null : { row: edit, text: elapsed < 360 ? sample[edit].prompt : next.prompt.slice(0, Math.floor((elapsed - 360) / 30)) },
  };
}

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
