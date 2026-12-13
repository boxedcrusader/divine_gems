import React from "react";
import { school } from "../school";

function Testimonials() {
  return (
    <section className="on-maroon bg-maroon text-cream py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-4xl md:text-5xl">What parents say</h2>
        <p className="mt-3">Sample reviews for this demo.</p>
        <ul className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {school.testimonials.map((t) => (
            <li key={t.by}>
              <figure className="h-full bg-cream text-maroon rounded p-6 flex flex-col justify-between gap-6">
                <blockquote className="text-lg leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="font-semibold">{t.by}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
