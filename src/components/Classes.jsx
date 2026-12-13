import React from "react";
import { Link } from "react-router-dom";
import { school } from "../school";

function Classes() {
  return (
    <section className="bg-white text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10 items-start">
        <div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Classes and fees</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Fees are per term and include books. {school.afterSchool} is extra.
          </p>
          <Link
            to="/admission"
            className="inline-flex items-center min-h-12 mt-6 bg-maroon text-cream px-6 font-semibold rounded hover:bg-maroon-hover active:translate-y-px transition-transform"
          >
            See how admission works
          </Link>
        </div>
        <table className="w-full text-left text-lg border-collapse">
          <thead>
            <tr className="border-b-4 border-maroon">
              <th scope="col" className="py-3 pr-4 font-semibold">Class</th>
              <th scope="col" className="py-3 pr-4 font-semibold">Ages</th>
              <th scope="col" className="py-3 font-semibold text-right">Fee per term</th>
            </tr>
          </thead>
          <tbody>
            {school.classes.map((c) => (
              <tr key={c.name} className="border-b border-maroon/20">
                <th scope="row" className="py-4 pr-4 font-display font-normal text-xl">{c.name}</th>
                <td className="py-4 pr-4 text-maroon-muted">{c.ages}</td>
                <td className="py-4 text-right tabular-nums">{c.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Classes;
