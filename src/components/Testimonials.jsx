import React from "react";
import { motion } from "motion/react";
import { Reveal, RevealWords } from "./Reveal";
import { pin, rise } from "../motion";
import { school } from "../school";

// Parents' notes, pinned up one by one. Each lifts a little under the pointer.
function Testimonials() {
  return (
    <section className="on-maroon bg-maroon text-cream py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealWords text="What parents say" className="font-display text-4xl md:text-5xl" />
        <Reveal delay={0.2}>
          <motion.p variants={rise} className="mt-3">
            Sample reviews for this demo.
          </motion.p>
        </Reveal>
        <Reveal as="ul" stagger={0.15} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {school.testimonials.map((t, i) => (
            <motion.li key={t.by} variants={pin} custom={i}>
              <figure className="lift h-full bg-cream text-maroon rounded p-6 flex flex-col justify-between gap-6">
                <blockquote className="text-lg leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="font-semibold">{t.by}</figcaption>
              </figure>
            </motion.li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default Testimonials;
