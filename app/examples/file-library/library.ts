export const kinds = ["Document", "PDF", "Spreadsheet"] as const;
export type Kind = (typeof kinds)[number];
export type FileItem = { name: string; kind: Kind; shared: boolean };
export type Collection = { name: string; shared: boolean; files: FileItem[] };
export type Scene = "Data" | "Loading" | "Empty";

function file(name: string, kind: Kind, shared = false): FileItem { return { name, kind, shared }; }

export const templates = [
  file("Brand-Handbook", "PDF", true), file("Campaign-Planner", "Spreadsheet", true),
  file("Design-Notes", "Document"), file("Weekly-Summary", "Spreadsheet"),
];
export const collections: Collection[] = [
  { name: "Launch campaign", shared: true, files: [templates[1], file("Launch brief", "Document"), file("Media plan", "Spreadsheet"), file("Schedule", "PDF"), file("Copy notes", "Document")] },
  { name: "Brand studio", shared: true, files: [templates[0], file("Voice guide", "Document"), file("Logo usage", "PDF")] },
  { name: "Hiring plans", shared: false, files: [file("Role profile", "Document"), file("Interview guide", "PDF"), file("Scorecards", "Spreadsheet"), file("Offers", "Spreadsheet")] },
  { name: "Research notes", shared: false, files: [templates[2], file("Findings", "PDF")] },
];

export function visible<T extends { name: string }>(items: T[], query: string, reverse: boolean) {
  return items.filter(item => item.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (reverse ? -1 : 1) * a.name.localeCompare(b.name, "en", { numeric: true }));
}
export function untitled(base: string, items: {name: string}[]) {
  let name = base;
  for (let n = 2; items.some(item => item.name === name); n++) name = `${base} ${n}`;
  return name;
}
