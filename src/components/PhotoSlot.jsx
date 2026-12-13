import React, { useId } from "react";
import { motion } from "motion/react";

// A marked stand-in where a school's own photo goes. Hatching means "to be
// filled in", so it never passes for a real photo. `variants` and `custom`
// let a <Reveal> around it pin it into place (see ../motion).
function PhotoSlot({ label, className = "aspect-[4/3]", variants, custom }) {
  const id = useId();
  return (
    <motion.div
      variants={variants}
      custom={custom}
      role="img"
      aria-label={`Placeholder for a photo: ${label}`}
      className={`relative w-full overflow-hidden rounded border-2 border-dashed border-maroon/40 bg-cream ${className}`}
    >
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="2" height="14" className="fill-maroon/10" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-4 text-center text-maroon">
        <span className="text-sm">Photo</span>
        <span className="font-display text-xl leading-tight">{label}</span>
      </div>
    </motion.div>
  );
}

export default PhotoSlot;
