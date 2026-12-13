import React from "react";
import { Link } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";

const requirements = [
  "Completed application form",
  "Two (2) passport photographs of the child",
  "Birth certificate",
  "Last academic result (for Primary/Secondary admission)",
  "Valid ID card of parent/guardian",
  "One passport photograph of parent/guardian",
  "Writing materials",
];

function Admission() {
  return (
    <>
      <Navbar />
      <PageHeader
        title="Admission process"
        image="/nice_images/grad_pics.webp"
        alt="Pupils in graduation gowns"
        width="1280"
        height="914"
      >
        <p className="text-lg leading-relaxed mt-6 max-w-xl">
          Admission into Divine Gems Nursery and Primary School is through an entrance examination. Interested
          applicants are required to purchase and complete an application form. Walk-in entrance examinations are also
          available.
        </p>
      </PageHeader>

      <main className="bg-white text-maroon py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 md:gap-16">
          <div className="space-y-12">
            <section>
              <h2 className="font-display text-3xl md:text-4xl">Application form</h2>
              <ul className="mt-5 text-lg space-y-3">
                <li className="flex gap-3">
                  <Check size={22} className="shrink-0 mt-1" aria-hidden="true" />
                  Form cost: ₦5,000 (non-refundable)
                </li>
                <li className="flex gap-3">
                  <Check size={22} className="shrink-0 mt-1" aria-hidden="true" />
                  Forms must be submitted on or before the exam day
                </li>
                <li className="flex gap-3">
                  <Check size={22} className="shrink-0 mt-1" aria-hidden="true" />
                  Walk-in entrance exams are allowed
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-3xl md:text-4xl">Entrance exam scope</h2>
              <dl className="mt-5 text-lg divide-y divide-maroon/20 border-y border-maroon/20">
                <div className="py-3 grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
                  <dt className="font-semibold">Mathematics</dt>
                  <dd>Arithmetic and Logical Reasoning</dd>
                </div>
                <div className="py-3 grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
                  <dt className="font-semibold">English</dt>
                  <dd>Comprehension and Oral Proficiency</dd>
                </div>
              </dl>
              <p className="text-lg leading-relaxed mt-5 max-w-prose">
                The exam is designed to assess each child’s academic strengths and weaknesses to ensure proper class
                placement and support.
              </p>
            </section>
          </div>

          <section className="md:border-l md:border-maroon/20 md:pl-16">
            <h2 className="font-display text-3xl md:text-4xl">Admission requirements</h2>
            <ul className="mt-5 text-lg space-y-3">
              {requirements.map((r) => (
                <li key={r} className="flex gap-3">
                  <Check size={22} className="shrink-0 mt-1" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      {/* Next step */}
      <section className="on-maroon bg-maroon text-cream border-t-2 border-yellow-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-2xl md:text-3xl max-w-2xl leading-snug">
            For more information, please contact the school office or visit during working hours.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+2348039339004"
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
