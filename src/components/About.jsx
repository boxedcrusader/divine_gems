import React from "react";
import { motion } from "motion/react";
import PageHeader from "./PageHeader";
import { Reveal, RevealWords, Signature } from "./Reveal";
import { pin, rise } from "../motion";
import PhotoSlot from "./PhotoSlot";
import Core_Values from "./Core-Values";
import { school } from "../school";

function About() {
  return (
    <>
      <PageHeader title="About us" photo="The school building">
        <p className="text-lg leading-relaxed mt-6 max-w-xl">
          {school.fullName} has taught children in {school.area} since {school.founded}.
        </p>
      </PageHeader>

      <main>
        <section className="bg-white text-maroon py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-10 md:gap-16 items-start">
            <div>
              <RevealWords text="A word from our head teacher" className="font-display text-4xl md:text-5xl leading-[1.1]" />
              <Reveal stagger={0.12} delay={0.2}>
                <div className="space-y-4 text-lg leading-relaxed mt-6 max-w-prose">
                  {school.head.message.map((p) => (
                    <motion.p key={p.slice(0, 20)} variants={rise}>
                      {p}
                    </motion.p>
                  ))}
                </div>
                <p className="mt-6">
                  <Signature className="font-display text-2xl">{school.head.name}</Signature>
                  <motion.span variants={rise} className="block text-maroon-muted">
                    {school.head.role}
                  </motion.span>
                </p>
              </Reveal>
            </div>
            <Reveal>
              <PhotoSlot label={`${school.head.role}'s portrait`} className="aspect-[4/5] max-w-sm" variants={pin} custom={1} />
            </Reveal>
          </div>
        </section>

        <section className="bg-cream text-maroon py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 md:gap-16 items-center">
            <Reveal>
              <PhotoSlot label="A lesson in progress" variants={pin} custom={0} />
            </Reveal>
            <div>
              <RevealWords text="What we want for every child" className="font-display text-4xl md:text-5xl leading-[1.1]" />
              <Reveal delay={0.25}>
                <motion.p variants={rise} className="text-lg leading-relaxed mt-6 max-w-prose">
                  {school.vision}
                </motion.p>
              </Reveal>
            </div>
          </div>
        </section>

        <Core_Values />
      </main>
    </>
  );
}

export default About;
