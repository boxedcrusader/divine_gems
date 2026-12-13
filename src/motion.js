// Shared scroll-reveal motions, named for what they show. A section wraps its
// parts in <Reveal> (components/Reveal.jsx), which plays these once, in order,
// when the section comes into view. Transform and opacity only.

export const ease = [0.2, 0.8, 0.2, 1];
const sew = [0.65, 0, 0.35, 1];

// A container that plays its children one after another.
export const group = (stagger = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

// Content rising into place.
export const rise = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

// A rule drawn from left to right (needs origin-left on the element).
export const draw = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease: sew } },
};

// A row slid in from the right, like a line being filled in on a register.
export const slide = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

// A teacher's stamp: lands big and tilted, then settles.
export const stamp = {
  hidden: { opacity: 0, scale: 2, rotate: -14 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 420, damping: 17 } },
};

// A photo or note pinned to a board: drops in tilted (alternating by index,
// passed as `custom`) and straightens.
export const pin = {
  hidden: (i = 0) => ({ opacity: 0, y: 56, rotate: i % 2 ? 5 : -5 }),
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 110, damping: 15 } },
};

// A tick in a checklist.
export const tick = {
  hidden: { opacity: 0, scale: 0, rotate: -40 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 520, damping: 18 } },
};

// A word rising out of its line (inside a clipped box).
export const word = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.75, ease } },
};

// A signature written left to right: the outer box slides one way and the
// text inside slides back the other, so the text stays still while it's
// uncovered.
export const wipe = {
  hidden: { x: "-101%" },
  show: { x: 0, transition: { duration: 1.1, ease: sew } },
};
export const unwipe = {
  hidden: { x: "101%" },
  show: { x: 0, transition: { duration: 1.1, ease: sew } },
};
