import React from "react";
import { motion } from "motion/react";
import { Reveal, RevealWords, Signature } from "./Reveal";
import { rise } from "../motion";
import { school } from "../school";

// The head teacher's letter: the paragraphs rise in, then her name is
// uncovered left to right like a signature.
function Address() {
  return (
    <section className="bg-white text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10">
        <RevealWords
          text={`A word from our ${school.head.role.toLowerCase()}`}
          className="font-display text-4xl md:text-5xl leading-[1.1]"
        />
        <Reveal stagger={0.12} className="space-y-4 text-lg leading-relaxed max-w-prose">
          {school.head.message.map((p) => (
            <motion.p key={p.slice(0, 20)} variants={rise}>
              {p}
            </motion.p>
          ))}
          <p className="pt-2">
            <Signature className="font-display text-2xl">{school.head.name}</Signature>
            <motion.span variants={rise} className="block text-maroon-muted">
              {school.head.role}
            </motion.span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default Address;
