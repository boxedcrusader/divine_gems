import React, { useId } from "react";

// The demo school's made-up crest: a rising sun over an open book, for the
// motto "Every child a light". Simple shapes so it holds up at 32px.
// With `animated`, the hero plays it in order: the book opens, the sun rises
// out of it and the rays burst, then the letters settle (see index.css).
function Crest({ className = "w-16", title, animated = false }) {
  const clip = useId();
  const a = (name) => (animated ? name : undefined);
  const rays = [
    [100, 50, 100, 62],
    [66, 64, 74, 72],
    [134, 64, 126, 72],
    [52, 96, 64, 96],
    [136, 96, 148, 96],
  ];
  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
    >
      <defs>
        {/* Keeps the rising sun hidden behind the book until it clears the pages */}
        <clipPath id={clip}>
          <rect width="200" height="121" />
        </clipPath>
      </defs>
      <path
        d="M100 8 L188 36 V118 C188 176 150 212 100 232 C50 212 12 176 12 118 V36 Z"
        className="fill-cream stroke-yellow-200"
        strokeWidth="8"
      />
      <g className="stroke-maroon" strokeWidth="6" strokeLinecap="round">
        {rays.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={a("crest-ray")} style={animated ? { "--i": i } : undefined} />
        ))}
      </g>
      <g clipPath={`url(#${clip})`}>
        <circle cx="100" cy="100" r="24" className={`fill-yellow-200 stroke-maroon ${a("crest-sun") ?? ""}`} strokeWidth="5" />
      </g>
      <path d="M40 120 Q70 108 97 120 V172 Q70 160 40 172 Z" className={`fill-maroon ${a("crest-page-l") ?? ""}`} />
      <path d="M103 120 Q130 108 160 120 V172 Q130 160 103 172 Z" className={`fill-maroon ${a("crest-page-r") ?? ""}`} />
      <text x="100" y="208" textAnchor="middle" className={`fill-maroon font-display ${a("crest-letters") ?? ""}`} fontSize="30">
        LH
      </text>
    </svg>
  );
}

export default Crest;
