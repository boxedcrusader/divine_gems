import React from "react";

// The demo school's made-up crest: a rising sun over an open book, for the
// motto "Every child a light". Simple shapes so it holds up at 32px.
function Crest({ className = "w-16", title }) {
  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
    >
      <path
        d="M100 8 L188 36 V118 C188 176 150 212 100 232 C50 212 12 176 12 118 V36 Z"
        className="fill-cream stroke-yellow-200"
        strokeWidth="8"
      />
      <g className="stroke-maroon" strokeWidth="6" strokeLinecap="round">
        <line x1="100" y1="50" x2="100" y2="62" />
        <line x1="66" y1="64" x2="74" y2="72" />
        <line x1="134" y1="64" x2="126" y2="72" />
        <line x1="52" y1="96" x2="64" y2="96" />
        <line x1="136" y1="96" x2="148" y2="96" />
      </g>
      <circle cx="100" cy="100" r="24" className="fill-yellow-200 stroke-maroon" strokeWidth="5" />
      <path d="M40 120 Q70 108 97 120 V172 Q70 160 40 172 Z" className="fill-maroon" />
      <path d="M103 120 Q130 108 160 120 V172 Q130 160 103 172 Z" className="fill-maroon" />
      <text x="100" y="208" textAnchor="middle" className="fill-maroon font-display" fontSize="30">
        LH
      </text>
    </svg>
  );
}

export default Crest;
