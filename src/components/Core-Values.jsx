import React from "react";
import { school } from "../school";

// Laid out as a report card: one row per value, the way a child's subjects are listed.
function Core_Values() {
  return (
    <section className="bg-cream text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10 items-start">
        <div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Our values</h2>
          <p className="mt-4 text-lg">What we look for in every child, every day.</p>
        </div>
        <div className="bg-white border-2 border-maroon rounded overflow-hidden">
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
                <tr key={v.title} className="border-t border-maroon/20 align-baseline">
                  <td className="py-4 pl-5 font-display text-3xl" aria-hidden="true">
                    {v.letter}
                  </td>
                  <th scope="row" className="py-4 pr-4 font-semibold">
                    {v.title}
                  </th>
                  <td className="py-4 pr-5 text-maroon-muted">{v.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Core_Values;
