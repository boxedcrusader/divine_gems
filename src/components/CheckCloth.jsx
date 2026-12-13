import React, { useId } from "react";

// The school blazer's black-and-white check, drawn as a repeating SVG tile
// that fills its parent. `tile` sets the size of one square of the weave.
function CheckCloth({ tile = 16, className = "" }) {
  const id = useId();
  const band = tile * 0.375;
  const line = tile * 0.6875;
  const thread = tile / 16;
  return (
    <svg className={`absolute inset-0 w-full h-full ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width={tile} height={tile} patternUnits="userSpaceOnUse">
          <rect width={tile} height={tile} className="fill-white" />
          <rect width={band} height={tile} className="fill-black/75" />
          <rect width={tile} height={band} className="fill-black/75" />
          <rect x={line} width={thread} height={tile} className="fill-black/60" />
          <rect y={line} width={tile} height={thread} className="fill-black/60" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default CheckCloth;
