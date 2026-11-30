import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function MicIcon(props: P) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <rect x="5.5" y="1.5" width="5" height="8.5" rx="2.5" fill="currentColor" />
      <path d="M3 7.5v.5a5 5 0 0 0 10 0v-.5M8 13v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function WaveIcon(props: P) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden {...props}>
      <rect x="0.5" y="5" width="2" height="6" rx="1" />
      <rect x="3.7" y="1" width="2" height="14" rx="1" />
      <rect x="7" y="4" width="2" height="8" rx="1" />
      <rect x="10.2" y="1" width="2" height="14" rx="1" />
      <rect x="13.5" y="5" width="2" height="6" rx="1" />
    </svg>
  );
}

export function RecordIcon(props: P) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="3" fill="currentColor" />
    </svg>
  );
}

export function BlobIcon(props: P) {
  return (
    <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden {...props}>
      <g fill="currentColor">
        <circle cx="10" cy="17" r="8.5" />
        <circle cx="19" cy="11.5" r="9" />
        <circle cx="25" cy="16" r="7.5" />
        <circle cx="16" cy="20" r="8" />
      </g>
      <g stroke="var(--pl-blob-eye)" strokeWidth="2.4" strokeLinecap="round">
        <path d="M17.5 10.5l1 2.6" />
        <path d="M23 10l1 2.6" />
      </g>
    </svg>
  );
}
