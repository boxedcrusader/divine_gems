import React from "react";

// The stitching round the blazer pocket, drawn as separate stitches so the
// hero can sew them one by one (each fades in after the last). The pocket is
// always 4:5, so the geometry lives in a fixed 400 x 500 box.
const W = 400;
const H = 500;
const INSET = 12.5; // matches the old inset-3 dashed border
const RT = 2; // top corner radius
const RB = 33; // bottom corner radius, following the pocket's rounded bottom
const WELT = 58; // the line across the top of the pocket
const DASH = 8;
const GAP = 6;

function outline() {
  const l = INSET;
  const t = INSET;
  const r = W - INSET;
  const b = H - INSET;
  // Clockwise from the top-left corner. Angles in degrees, y pointing down.
  return [
    { from: [l + RT, t], to: [r - RT, t] },
    { c: [r - RT, t + RT], r: RT, a0: -90, a1: 0 },
    { from: [r, t + RT], to: [r, b - RB] },
    { c: [r - RB, b - RB], r: RB, a0: 0, a1: 90 },
    { from: [r - RB, b], to: [l + RB, b] },
    { c: [l + RB, b - RB], r: RB, a0: 90, a1: 180 },
    { from: [l, b - RB], to: [l, t + RT] },
    { c: [l + RT, t + RT], r: RT, a0: 180, a1: 270 },
  ].map((s) => ({
    ...s,
    length: s.c ? (s.r * Math.abs(s.a1 - s.a0) * Math.PI) / 180 : Math.hypot(s.to[0] - s.from[0], s.to[1] - s.from[1]),
  }));
}

function pointAt(segments, distance) {
  let d = distance;
  for (const s of segments) {
    if (d <= s.length) {
      const u = s.length ? d / s.length : 0;
      if (s.c) {
        const a = ((s.a0 + (s.a1 - s.a0) * u) * Math.PI) / 180;
        return [s.c[0] + s.r * Math.cos(a), s.c[1] + s.r * Math.sin(a)];
      }
      return [s.from[0] + (s.to[0] - s.from[0]) * u, s.from[1] + (s.to[1] - s.from[1]) * u];
    }
    d -= s.length;
  }
  const last = segments[segments.length - 1];
  return pointAt(segments, last.length);
}

function buildStitches() {
  const segments = outline();
  const total = segments.reduce((sum, s) => sum + s.length, 0);
  const stitches = [];
  for (let s = 0; s + DASH <= total; s += DASH + GAP) {
    stitches.push([pointAt(segments, s), pointAt(segments, s + DASH)]);
  }
  for (let x = INSET; x + DASH <= W - INSET; x += DASH + GAP) {
    stitches.push([
      [x, WELT],
      [x + DASH, WELT],
    ]);
  }
  return stitches.map(([a, b]) => [a, b].map((p) => p.map((n) => Math.round(n * 10) / 10)));
}

const STITCHES = buildStitches();

function Stitches({ sew = false }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true" focusable="false">
      <g className="stroke-yellow-200" strokeWidth="3">
        {STITCHES.map(([a, b], i) => (
          <line
            key={i}
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            className={sew ? "stitch" : undefined}
            style={sew ? { "--i": i } : undefined}
          />
        ))}
      </g>
    </svg>
  );
}

export default Stitches;
