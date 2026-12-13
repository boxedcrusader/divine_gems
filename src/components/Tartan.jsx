import React from "react";
import CheckCloth from "./CheckCloth";

// A strip of the blazer check with a line of stitching, like the hem of the
// uniform. It runs under each page header and above the footer.
function Tartan({ className = "h-8" }) {
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <CheckCloth />
      <div className="absolute inset-x-0 top-1.5 border-t-2 border-dashed border-yellow-200" />
    </div>
  );
}

export default Tartan;
