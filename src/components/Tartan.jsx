import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import CheckCloth from "./CheckCloth";

// A strip of the blazer check with a line of stitching, like the hem of the
// uniform. It runs under each page header and above the footer. The cloth
// slides sideways as the page scrolls (`direction` sets which way), and the
// stitching is sewn across the first time the strip comes into view.
function Tartan({ className = "h-8", direction = 1 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], direction > 0 ? [-128, 0] : [0, -128]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <motion.div className="absolute inset-y-0 left-0 w-[calc(100%+128px)]" style={{ x: reduce ? -64 : x }}>
        <CheckCloth />
      </motion.div>
      <motion.div
        className="absolute inset-x-0 top-1.5 border-t-2 border-dashed border-yellow-200"
        initial={reduce ? false : { x: "-100%" }}
        whileInView={{ x: 0 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      />
    </div>
  );
}

export default Tartan;
