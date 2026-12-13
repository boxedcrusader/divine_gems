import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import CheckCloth from "./CheckCloth";
import Crest from "./Crest";

// Moving between pages: a panel of maroon cloth, hemmed with the check top
// and bottom and carrying the crest, rises over the old page; the window
// jumps to the top behind it; then it carries on up and away from the new
// page. It sits under the sticky nav, so the menu never disappears. The very
// first page a visitor lands on doesn't get the curtain, and nobody who asks
// for reduced motion gets it at all.
let visited = false;

const ease = [0.65, 0, 0.35, 1];

function Curtain(props) {
  return (
    <motion.div aria-hidden="true" className="fixed inset-0 z-40 bg-maroon flex items-center justify-center" {...props}>
      <div className="absolute inset-x-0 top-0 h-8">
        <CheckCloth />
      </div>
      <Crest className="w-20" />
      <div className="absolute inset-x-0 bottom-0 h-8">
        <CheckCloth />
      </div>
    </motion.div>
  );
}

function Page({ children }) {
  const reduce = useReducedMotion();
  const [arriving] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);
  const lift = arriving && !reduce;

  // The rising curtain waits below the screen, invisible, until the page leaves.
  return (
    <div style={{ "--d": lift ? "0.25s" : "0s" }}>
      {!reduce && (
        <Curtain
          initial={{ y: "101%", opacity: 0 }}
          animate={{ y: "101%", opacity: 0 }}
          exit={{ y: "0%", opacity: 1 }}
          transition={{ y: { duration: 0.35, ease }, opacity: { duration: 0 } }}
        />
      )}
      {lift && <Curtain initial={{ y: "0%" }} animate={{ y: "-101%" }} transition={{ duration: 0.45, ease }} />}
      {children}
    </div>
  );
}

export default Page;
