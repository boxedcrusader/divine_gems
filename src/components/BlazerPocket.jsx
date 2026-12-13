import React, { useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import CheckCloth from "./CheckCloth";
import Crest from "./Crest";
import Stitches from "./Stitches";

// The hero's signature: the crest sewn onto a blazer breast pocket, the way
// pupils wear it. When it comes into view (on load on a laptop, after a short
// scroll on a phone) the cloth is woven (warp threads, then weft), the pocket
// is stitched round, the badge is pressed on and the crest plays (index.css
// has the timeline; it waits, paused, until the `play` class is added). With a mouse, the pocket tilts toward the
// pointer and the badge stands off the cloth. All of it is off for anyone
// who asks for reduced motion.
function BlazerPocket({ label }) {
  const reduce = useReducedMotion();
  const stage = useRef(null);
  const inView = useInView(stage, { once: true, amount: 0.35 });
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 160, damping: 18 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), spring);

  const tilt = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width - 0.5);
    py.set((e.clientY - box.top) / box.height - 0.5);
  };
  const settle = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={stage}
      className={`pocket-stage ${inView ? "play" : ""} pocket-in relative mx-auto w-full max-w-xs md:max-w-sm [perspective:1000px]`}
      onPointerMove={tilt}
      onPointerLeave={settle}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative aspect-[4/5]">
        <div className="absolute inset-0 overflow-hidden rounded-t-md rounded-b-[2.5rem] border-4 border-cream bg-white">
          <div className="weave-warp absolute inset-0">
            <CheckCloth tile={28} part="warp" />
          </div>
          <div className="weave-weft absolute inset-0">
            <CheckCloth tile={28} part="weft" />
          </div>
          <Stitches sew />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pt-10 [transform:translateZ(36px)]">
          <Crest animated className="badge-in w-3/5" title={label} />
        </div>
      </motion.div>
    </div>
  );
}

export default BlazerPocket;
