import { useId } from "react";

const beats = [
  [14,32,40,42,42,42,42,40,28,14,20,34,40,42,43,42,42,40,31,20,20],
  [12,24,38,42,42,42,42,40,32,14,8,13,30,36,38,38,38,36,28,11,11],
  [12,28,40,42,42,42,42,40,28,12,8,18,36,42,44,44,42,38,28,10,10],
  [14,32,40,42,42,42,42,38,24,12,10,20,26,30,32,34,34,34,34,34,32],
];
const shapes = ["petals", "star", "flower", "asterisk"];
const six = [0,60,120,180,240,300];

export function Working() {
  const id = useId();
  return <span className="sd-working" role="status" aria-label="Working"><svg aria-hidden="true" viewBox="-24 -24 48 4032" width="24" height="2016" fill="currentColor"><defs>
    <circle id={id+"dot"} r="24"/>
    <g id={id+"sun"}>{Array.from({length:10}, (_,i) => <path key={i} transform={`rotate(${i*36})`} d="M0 0V-21.6" stroke="currentColor" strokeWidth="4.8" strokeLinecap="round"/>)}</g>
    <g id={id+"petals"}>{six.map(a => <path key={a} transform={`rotate(${a})`} d="M0 0C-1-4-5-14-5-18.5a5 5 0 0 1 10 0C5-14 1-4 0 0Z"/>)}</g>
    <g id={id+"star"}>{six.map(a => <path key={a} transform={`rotate(${a})`} d="M-4.5 1 0-24 5 1Z"/>)}</g>
    <g id={id+"flower"}><circle r="4.5"/>{six.map(a => <path key={a} transform={`rotate(${a})`} d="M0-5C-3-8-5-14-5-19a5 5 0 0 1 10 0C5-14 3-8 0-5Z"/>)}</g>
    <g id={id+"asterisk"}>{six.map(a => <path key={a} transform={`rotate(${a})`} d="M-2 1-3-24H3L2 1Z"/>)}</g>
  </defs>{beats.flatMap((beat,b) => beat.map((size,i) => {
    const frame = b*21+i;
    const shape = size <= 14 && (i < 11 || b === 2) ? "dot" : i < 10 ? "sun" : shapes[b];
    return <use key={frame} href={"#"+id+shape} transform={`translate(0 ${frame*48}) scale(${size/48})`}/>;
  }))}</svg></span>;
}
