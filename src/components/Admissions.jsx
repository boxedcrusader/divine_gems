import React from "react";
import { Link } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import { motion } from "motion/react";
import PageHeader from "./PageHeader";
import { Reveal, RevealWords } from "./Reveal";
import { draw, group, rise, slide, tick, word } from "../motion";
import { school } from "../school";

function Admission() {
  return (
    <>
      <PageHeader title="Admission" photo="Pupils on their first day">
        <p className="text-lg leading-relaxed mt-6 max-w-xl">
          Admission is by entrance exam. The next one is on{" "}
          <strong className="font-semibold text-yellow-200">{school.nextExam}</strong>.
        </p>
      </PageHeader>

      <main className="bg-white text-maroon">
        {/* Four steps, in order */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <RevealWords text="How to apply" className="font-display text-4xl md:text-5xl" />
          {/* The steps play in order: each rule is drawn, its number rises, then the words */}
          <Reveal as="ol" stagger={0.22} amount={0.3} className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {school.admissionSteps.map((s, i) => (
              <motion.li key={s.title} variants={group(0.08)} className="relative pt-4">
                <motion.span aria-hidden="true" variants={draw} className="absolute top-0 inset-x-0 h-1 bg-maroon origin-left" />
                <span className="inline-block overflow-hidden align-top font-display text-4xl text-maroon-muted" aria-hidden="true">
                  <motion.span className="inline-block" variants={word}>
                    {i + 1}
                  </motion.span>
                </span>
                <motion.h3 variants={rise} className="font-semibold text-xl mt-2">{s.title}</motion.h3>
                <motion.p variants={rise} className="mt-2 leading-relaxed text-maroon-muted">{s.desc}</motion.p>
              </motion.li>
            ))}
          </Reveal>
        </section>

        <section className="bg-cream">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <RevealWords text="What to bring" className="font-display text-3xl md:text-4xl" />
              {/* Each item is ticked off in turn */}
              <Reveal as="ul" stagger={0.14} delay={0.2} amount={0.4} className="mt-5 text-lg space-y-3">
                {[`Your completed application form (${school.formPrice})`, ...school.requirements].map((r) => (
                  <motion.li key={r} variants={group(0.05)} className="flex gap-3">
                    <motion.span variants={tick} className="shrink-0 mt-1 inline-flex">
                      <Check size={22} aria-hidden="true" />
                    </motion.span>
                    <motion.span variants={slide}>{r}</motion.span>
                  </motion.li>
                ))}
              </Reveal>
            </div>
            <div>
              <RevealWords text="What the exam covers" className="font-display text-3xl md:text-4xl" />
              <Reveal stagger={0.12} delay={0.2} amount={0.3}>
                <dl className="mt-5 text-lg divide-y divide-maroon/20 border-y border-maroon/20">
                  {school.examScope.map((e) => (
                    <motion.div key={e.subject} variants={slide} className="py-3 grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
                      <dt className="font-semibold">{e.subject}</dt>
                      <dd>{e.topics}</dd>
                    </motion.div>
                  ))}
                </dl>
                <motion.p variants={rise} className="text-lg leading-relaxed mt-5 max-w-prose">
                  The exam shows us where your child is, so we can place them in the right class. Nobody fails it.
                </motion.p>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Next step */}
      <section className="on-maroon bg-maroon text-cream border-t-2 border-yellow-200">
        <Reveal stagger={0.15} amount={0.5} className="max-w-6xl mx-auto px-4 sm:px-6 py-14 flex flex-wrap items-center justify-between gap-6">
          <motion.p variants={rise} className="font-display text-2xl md:text-3xl max-w-2xl leading-snug">
            Questions about admission? Call the school office, or visit on any school day.
          </motion.p>
          <motion.div variants={rise} className="flex flex-wrap gap-3">
            <a href={`tel:${school.phone.tel}`} className="group btn btn-cream">
              <Phone size={20} aria-hidden="true" className="ring-on-hover" />
              Call the school
            </a>
            <Link to="/contact" className="btn btn-outline">
              Contact the school
            </Link>
          </motion.div>
        </Reveal>
      </section>
    </>
  );
}

export default Admission;
