import React from "react";
import CheckCloth from "./CheckCloth";
import Crest from "./Crest";

// The hero's signature: the crest sewn onto a blazer breast pocket, the way
// pupils wear it. On load the pocket rises into place and the badge settles
// onto it; both are off for anyone who asks for reduced motion.
function BlazerPocket({ label }) {
  return (
    <div className="pocket-in relative mx-auto w-full max-w-xs md:max-w-sm aspect-[4/5] overflow-hidden rounded-t-md rounded-b-[2.5rem] border-4 border-cream">
      <CheckCloth tile={28} />
      {/* Stitching round the pocket and along its top welt */}
      <div className="absolute inset-3 rounded-t-sm rounded-b-[2rem] border-2 border-dashed border-yellow-200" />
      <div className="absolute inset-x-3 top-14 border-t-2 border-dashed border-yellow-200" />
      <div className="absolute inset-0 flex items-center justify-center pt-10">
        <Crest className="badge-in w-3/5 drop-shadow-none" title={label} />
      </div>
    </div>
  );
}

export default BlazerPocket;
