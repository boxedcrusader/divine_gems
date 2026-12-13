import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Reveal, RevealWords } from "./Reveal";
import { rise, slide } from "../motion";
import { school } from "../school";

// Fees as a register: on scroll the rows are filled in one after another.
function Classes() {
  return (
    <section className="bg-white text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10 items-start">
        <div>
          <RevealWords text="Classes and fees" className="font-display text-4xl md:text-5xl leading-[1.1]" />
          <Reveal delay={0.25}>
            <motion.p variants={rise} className="mt-4 text-lg leading-relaxed">
              Fees are per term and include books. {school.afterSchool} is extra.
            </motion.p>
            <motion.div variants={rise}>
              <Link to="/admission" className="btn btn-maroon mt-6">
                See how admission works
              </Link>
            </motion.div>
          </Reveal>
        </div>
        <table className="w-full text-left text-lg border-collapse">
          <thead>
            <tr className="border-b-4 border-maroon">
              <th scope="col" className="py-3 pr-4 font-semibold">Class</th>
              <th scope="col" className="py-3 pr-4 font-semibold">Ages</th>
              <th scope="col" className="py-3 font-semibold text-right">Fee per term</th>
            </tr>
          </thead>
          <Reveal as="tbody" stagger={0.08} delay={0.1}>
            {school.classes.map((c) => (
              <motion.tr key={c.name} variants={slide} className="border-b border-maroon/20">
                <th scope="row" className="py-4 pr-4 font-display font-normal text-xl">{c.name}</th>
                <td className="py-4 pr-4 text-maroon-muted">{c.ages}</td>
                <td className="py-4 text-right tabular-nums">{c.fee}</td>
              </motion.tr>
            ))}
          </Reveal>
        </table>
      </div>
    </section>
  );
}

export default Classes;
