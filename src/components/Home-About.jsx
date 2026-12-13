import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import PhotoSlot from "./PhotoSlot";
import { Reveal, RevealWords } from "./Reveal";
import { pin, rise } from "../motion";
import { school } from "../school";

function Home_About() {
  return (
    <section className="bg-cream text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 md:gap-16 items-center">
        <div>
          <RevealWords text="Small classes, known by name" className="font-display text-4xl md:text-5xl leading-[1.1]" />
          <Reveal delay={0.3}>
            <motion.p variants={rise} className="text-lg leading-relaxed mt-6 max-w-prose">
              Since {school.founded}, {school.name} has kept every class small, so teachers can see how each child is
              doing and help before anyone falls behind. Parents get a note home every week.
            </motion.p>
            <motion.div variants={rise}>
              <Link to="/about" className="inline-flex items-center min-h-11 mt-4 font-semibold underline underline-offset-4">
                About the school
              </Link>
            </motion.div>
          </Reveal>
        </div>
        {/* The photos are pinned up one by one, like a noticeboard */}
        <Reveal stagger={0.15} className="grid grid-cols-2 gap-4">
          <PhotoSlot label="A class at work" className="row-span-2 h-full min-h-72" variants={pin} custom={0} />
          <PhotoSlot label="Pupils at play" className="aspect-square" variants={pin} custom={1} />
          <PhotoSlot label="Graduation day" className="aspect-square" variants={pin} custom={2} />
        </Reveal>
      </div>
    </section>
  );
}

export default Home_About;
