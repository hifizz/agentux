import { useId } from "react";
import type { Run } from "./run";

export function Wires({ kind, rows }: { kind: "input" | "tree" | "output"; rows: Run["rows"] }) {
  const prefix = useId();
  const tree = kind === "tree", output = kind === "output";
  const width = tree ? 44 : 48;
  return <svg className="fc-wires" data-layout={kind} width={width} height="270" viewBox={`0 0 ${width} 270`} aria-hidden="true">
    {rows.map(({status, model}, index) => {
      const cy = 30 + index * 70, from = output ? cy : 135, to = output ? 135 : cy;
      const d = tree ? `M20 0V${cy-10}q0 10 10 10h12` : `M0 ${from}C26.4 ${from} 21.6 ${to} 48 ${to}`;
      const state = output && status !== "answered" ? "waiting" : status;
      const id = `${prefix}-${index}`;
      return <g key={model.name}><path className="fc-wire" d={d} pathLength="1" data-status={state}/>
        {state === "trying" && <>
          <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2={tree ? 0 : 33.6} y1="0" y2={tree ? 120 : 0}>
            <stop stopColor="var(--fc-blue)" stopOpacity="0"/><stop offset=".5" stopColor="var(--fc-blue)"/><stop offset="1" stopColor="var(--fc-blue)" stopOpacity="0"/>
            <animateTransform attributeName="gradientTransform" type="translate" from={tree ? "0 -120" : "-33.6 0"} to={tree ? "0 270" : "48 0"} dur="1.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .55 1"/>
          </linearGradient></defs>
          <path d={d} className="fc-packet" stroke={`url(#${id})`}/>
        </>}
      </g>;
    })}
  </svg>;
}
