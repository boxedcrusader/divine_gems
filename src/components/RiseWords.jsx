import React from "react";

// Splits a heading into words that rise out of their own line, one after
// another, when the page opens. Each word sits in a clipped box with a little
// padding so ascenders and descenders aren't cut; the negative margin gives
// that room back so the line spacing doesn't change.
function RiseWords({ text, delay = 0, step = 0.08 }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <React.Fragment key={i}>
      <span className="inline-block overflow-hidden align-top py-[0.08em] -my-[0.08em]">
        <span className="rise-word inline-block" style={{ "--delay": `${delay + i * step}s` }}>
          {word}
        </span>
      </span>
      {i < words.length - 1 && " "}
    </React.Fragment>
  ));
}

export default RiseWords;
