import { bitmaps } from "./bitmaps";

const outlines = {
  gear: "M7 1h3v2h2l2 2-1 2h2v3h-2l1 2-2 2-2-1v2H7v-2l-2 1-2-2 1-2H2V7h2L3 5l2-2 2 1z M6 6h5v5H6z",
  hourglass: "M3 1h10v2H3z M4 4h8l-1 3-3 2-3-2z M8 9l4 5H4z M2 15h12",
  pig: "M3 5h3V3h2l2-2v3l3 2v2h2v2h-2l-1 2h-1v3H9v-2H6v2H4v-3l-2-2V6H1 M10 6h1",
  meter: "M1 13v-3l2-4 3-2h4l3 2 2 4v3z M8 10l3-4 M3 9h2m2-4v2m5 2h2",
  compass: "M5 1h6l4 5v5l-4 4H5l-4-4V6z M8 4l2 4-2 4-2-4z",
  file: "M3 1h7l4 4v10H3z M10 1v5h4 M5 9h6m-3-3v6",
  case: "M1 6h14v8H1z M5 6V3h6v3 M1 9h14 M7 8h2v3H7z",
  window: "M1 2h14v12H1z M1 5h14 M3 3.5h1 M5 3.5h1 M6 8l-2 2 2 1m3 0 2-3",
  watch: "M6 1h4v3l3 2v6l-3 2v1H6v-1l-3-2V6l3-2z M8 6v3l2 2",
  eye: "M1 8l3-4h8l3 4-3 4H4z M7 6h3v4H7z M4 2l1 1m3-3v2m4 0-1 1",
};

export type GlyphName = keyof typeof bitmaps | keyof typeof outlines;

function pixelPath(rows: number[]) {
  let path = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < 16;) {
      if (!(row & (0x8000 >> x))) { x++; continue; }
      const start = x++;
      while (x < 16 && (row & (0x8000 >> x))) x++;
      const width = x - start;
      path += `M${start} ${y}h${width}v1h-${width}z`;
    }
  });
  return path;
}

function checklist(step: number) {
  const rows = [...bitmaps.list];
  const checks = [[3, 12], [4, 13], [5, 12], [6, 11], [7, 10], [8, 9]];
  for (const [x, y] of checks.slice(0, [0, 1, 2, 3, 6][Math.min(step, 4)])) rows[y] |= 0x8000 >> x;
  const shift = [0, 0, 0, 0, 0, 1, 2, 3, 6, 8][step];
  return rows.concat([0, 0], bitmaps.list.slice(9)).slice(shift, shift + 16);
}

function movingPixels(name: Exclude<keyof typeof bitmaps, "list">, frame: number) {
  const rows = [...bitmaps[name]];
  if (frame === 0) return rows;
  const beat = Math.floor(frame / 2) % 2;
  switch (name) {
    case "bug": {
      const legs = 0xe00f;
      return rows.map((v, y) => (v & ~legs) | ((rows[y + (y % 4 < 2 ? beat : -beat)] ?? 0) & legs));
    }
    case "check": {
      const tick = [0,0,0,0,3,6,12,0x0618,0x0330,0x01e0,0x00c0,0,0,0,0,0];
      return rows.map((v, y) => (v & ~tick[y]) | (v & tick[y] & (0xffff << Math.max(0, 12 - frame * 2))));
    }
    case "flask": rows[10 - beat] ^= 0x0200; rows[8 - beat] ^= 0x0080; return rows;
    case "steps": return rows.map((v, y) => (v & 0x01ff) | (((rows[y + beat] ?? 0) & 0xfe00) >> beat));
    case "glasses": return rows.map((v,y) => (rows[y - beat] ?? v));
    case "mail": rows[1] = beat ? 0 : rows[1]; rows[2] = beat ? 0x0040 : rows[2]; return rows;
    case "globe": return rows.map((v,y) => y > 1 && y < 14 && beat ? (v & 0xf00f) | ((v >> 1) & 0x0ff0) : v);
    case "puzzle": return rows.map((v, y) => (v & 0xff00) | ((rows[y + beat] ?? 0) & 0xff));
  }
}

function isBitmap(name: GlyphName): name is keyof typeof bitmaps { return Object.hasOwn(bitmaps, name); }

const strips = new Map<keyof typeof bitmaps, string[]>();
function strip(name: keyof typeof bitmaps) {
  let frames = strips.get(name);
  if (!frames) {
    frames = Array.from({ length: name === "list" ? 10 : 16 }, (_, i) => pixelPath(name === "list" ? checklist(i) : movingPixels(name, i)));
    strips.set(name, frames);
  }
  return frames;
}

export function PixelGlyph({ name }: { name: GlyphName }) {
  return <svg data-glyph={name} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
    {!isBitmap(name) ? <path className="pj-outline" d={outlines[name]} fill="none" stroke="currentColor" strokeWidth="1"/> :
      <g className="pj-strip">{strip(name).map((d,i) => <path key={i} d={d} transform={`translate(0 ${16*i})`} />)}</g>}
  </svg>;
}

export function PixelMascot() {
  return <svg className="pj-mascot" width="59" height="45" viewBox="0 0 59 45" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M10 5h39v10h10v10H49v10H10V25H0V15h10zm7 10v5h5v-5zm25 0v5h5v-5zM10 35h5v10h-5zm10 0h5v10h-5zm14 0h5v10h-5zm10 0h5v10h-5z"/></svg>;
}
