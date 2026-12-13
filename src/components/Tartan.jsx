import React, { useId } from "react";

// A strip of the school blazer's black-and-white check. It runs along the
// bottom of each page header, like the hem of the uniform.
function Tartan({ className = "h-8" }) {
  const id = useId();
  return (
    <svg className={`block w-full ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" className="fill-white" />
          <rect width="6" height="16" className="fill-black/75" />
          <rect width="16" height="6" className="fill-black/75" />
          <rect x="11" width="1" height="16" className="fill-black/60" />
          <rect y="11" width="16" height="1" className="fill-black/60" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default Tartan;
