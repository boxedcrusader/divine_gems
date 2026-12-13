import React from "react";
import { motion } from "motion/react";
import { Reveal, RevealWords } from "./Reveal";
import { ease, rise, stamp } from "../motion";
import { school } from "../school";

// Laid out as a report card: one row per value, the way a child's subjects
// are listed. On scroll the card rises, then each value's letter is stamped
// on like a grade, row by row.
const card = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease, staggerChildren: 0.14, delayChildren: 0.35 } },
};
const row = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3 } },
};

function Core_Values() {
  return (
    <section className="bg-cream text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10 items-start">
        <div>
          <RevealWords text="Our values" className="font-display text-4xl md:text-5xl leading-[1.1]" />
          <Reveal delay={0.2}>
            <motion.p variants={rise} className="mt-4 text-lg">
              What we look for in every child, every day.
            </motion.p>
          </Reveal>
        </div>
        <Reveal variants={card} amount={0.3} className="bg-white border-2 border-maroon rounded overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-maroon text-cream">
                <th scope="col" className="w-14 py-3 pl-5 font-semibold">
                  <span className="sr-only">Letter</span>
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">Value</th>
                <th scope="col" className="py-3 pr-5 font-semibold">What it looks like in class</th>
              </tr>
            </thead>
            <tbody>
              {school.values.map((v) => (
                <motion.tr key={v.title} variants={row} className="border-t border-maroon/20 align-baseline">
                  <td className="py-4 pl-5 font-display text-3xl" aria-hidden="true">
                    <motion.span className="inline-block" variants={stamp}>
                      {v.letter}
                    </motion.span>
                  </td>
                  <th scope="row" className="py-4 pr-4 font-semibold">
                    {v.title}
                  </th>
                  <td className="py-4 pr-5 text-maroon-muted">{v.desc}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

export default Core_Values;
