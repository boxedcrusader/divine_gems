import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { group, word, wipe, unwipe } from "../motion";

// Plays its motion children (anything with `variants` from ../motion) once,
// one after another, when it scrolls into view. For anyone who asks for
// reduced motion it starts in the finished state, so nothing is ever hidden.
export function Reveal({ as = "div", stagger, delay, amount = 0.2, variants, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      variants={variants ?? group(stagger, delay)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// A heading whose words rise out of their line one after another.
export function RevealWords({ as = "h2", text, className, stagger = 0.06 }) {
  const words = text.split(" ");
  return (
    <Reveal as={as} className={className} stagger={stagger} amount={0.6}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden align-top py-[0.08em] -my-[0.08em]">
            <motion.span className="inline-block" variants={word}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </Reveal>
  );
}

// A name revealed left to right, like a signature being written.
export function Signature({ children, className = "" }) {
  return (
    <motion.span className={`inline-block overflow-hidden align-top ${className}`} variants={wipe}>
      <motion.span className="inline-block" variants={unwipe}>
        {children}
      </motion.span>
    </motion.span>
  );
}
