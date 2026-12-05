import { useId } from "react";

export default function AlponaBorderEdge({ className = "", color = "currentColor" }) {
  const uid = useId().replace(/:/g, "");
  const pid = `${uid}-alpona-edge`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`alpona-border-edge ${className}`}
      width="100%"
      height="28"
      aria-hidden="true"
      style={{ color }}
    >
      <defs>
        <pattern id={pid} width="17.5" height="28" patternUnits="userSpaceOnUse">
          <g transform="scale(0.35)" fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <line x1="0" y1="11" x2="50" y2="11" strokeWidth="6" />
            <line x1="0" y1="22" x2="50" y2="22" strokeWidth="3.8" />
            <path d="M 0,37 C 11,37 19,31 25,23 C 31,31 39,37 50,37" fill="none" strokeWidth="3.8" />
            <path d="M 0,48 C 11,48 19,42 25,34 C 31,42 39,48 50,48" fill="none" strokeWidth="3.8" />
            <line x1="25" y1="34" x2="25" y2="62" strokeWidth="3.6" />
            <circle cx="25" cy="64" r="6.5" stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="28" fill={`url(#${pid})`} />
    </svg>
  );
}
