import React from "react";
import { Link } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import { school } from "../school";

function Admission() {
  return (
    <>
      <Navbar />
      <PageHeader title="Admission" photo="Pupils on their first day">
        <p className="text-lg leading-relaxed mt-6 max-w-xl">
          Admission is by entrance exam. The next one is on{" "}
          <strong className="font-semibold text-yellow-200">{school.nextExam}</strong>.
        </p>
      </PageHeader>

      <main className="bg-white text-maroon">
        {/* Four steps, in order */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <h2 className="font-display text-4xl md:text-5xl">How to apply</h2>
          <ol className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {school.admissionSteps.map((s, i) => (
              <li key={s.title} className="border-t-4 border-maroon pt-4">
                <span className="font-display text-4xl text-maroon-muted" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-xl mt-2">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-maroon-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-cream">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">What to bring</h2>
              <ul className="mt-5 text-lg space-y-3">
                <li className="flex gap-3">
                  <Check size={22} className="shrink-0 mt-1" aria-hidden="true" />
                  Your completed application form ({school.formPrice})
                </li>
                {school.requirements.map((r) => (
                  <li key={r} className="flex gap-3">
                    <Check size={22} className="shrink-0 mt-1" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl">What the exam covers</h2>
              <dl className="mt-5 text-lg divide-y divide-maroon/20 border-y border-maroon/20">
                {school.examScope.map((e) => (
                  <div key={e.subject} className="py-3 grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
                    <dt className="font-semibold">{e.subject}</dt>
                    <dd>{e.topics}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-lg leading-relaxed mt-5 max-w-prose">
                The exam shows us where your child is, so we can place them in the right class. Nobody fails it.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Next step */}
      <section className="on-maroon bg-maroon text-cream border-t-2 border-yellow-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-2xl md:text-3xl max-w-2xl leading-snug">
            Questions about admission? Call the school office, or visit on any school day.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${school.phone.tel}`}
              className="inline-flex items-center gap-2 min-h-12 bg-cream text-maroon px-6 font-semibold rounded hover:bg-yellow-200 active:translate-y-px transition-transform"
            >
              <Phone size={20} aria-hidden="true" />
              Call the school
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center min-h-12 border-2 border-cream px-6 font-semibold rounded hover:bg-cream/10 active:translate-y-px transition-transform"
            >
              Contact the school
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Admission;
