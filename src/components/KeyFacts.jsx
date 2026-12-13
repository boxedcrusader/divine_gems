import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { draw, group, rise } from "../motion";
import { school } from "../school";

// The four things parents ask first, answered right under the hero. On
// scroll, each fact's rule is drawn across and the fact rises under it.
function KeyFacts() {
  const facts = [
    { label: "Ages", value: "1 to 11" },
    { label: "Classes", value: "Crèche to Primary 6" },
    { label: "School day", value: "7:30am to 2:00pm" },
    { label: "Next entrance exam", value: school.nextExamShort, link: "/admission" },
  ];
  return (
    <section aria-label="Key facts" className="bg-white text-maroon">
      <Reveal
        as="dl"
        stagger={0.12}
        amount={0.4}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8"
      >
        {facts.map((f) => (
          <motion.div key={f.label} className="relative pt-5" variants={group(0.1)}>
            <dt className="text-maroon-muted">
              <motion.span aria-hidden="true" className="absolute top-0 inset-x-0 h-1 bg-maroon origin-left" variants={draw} />
              <motion.span className="inline-block" variants={rise}>
                {f.label}
              </motion.span>
            </dt>
            <motion.dd className="font-display text-2xl md:text-3xl mt-1 leading-tight" variants={rise}>
              {f.link ? (
                <Link
                  to={f.link}
                  className="inline-flex items-center min-h-11 underline decoration-2 underline-offset-4 decoration-yellow-200 hover:decoration-maroon"
                >
                  {f.value}
                </Link>
              ) : (
                f.value
              )}
            </motion.dd>
          </motion.div>
        ))}
      </Reveal>
    </section>
  );
}

export default KeyFacts;
