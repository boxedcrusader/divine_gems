import React from "react";

// Laid out as a report card: one row per value, the way a child's subjects are listed.
const coreValues = [
  { key: "E1", label: "E", title: "Educationally", desc: "Fostering a love for learning and academic excellence." },
  { key: "M", label: "M", title: "Morally", desc: "Upholding integrity and ethical standards." },
  { key: "P", label: "P", title: "Physically", desc: "Encouraging healthy habits and lifestyles." },
  { key: "E2", label: "E", title: "Emotionally", desc: "Fostering resilience and emotional intelligence." },
  { key: "S1", label: "S", title: "Socially", desc: "Building strong relationships and communities." },
  { key: "S2", label: "S", title: "Spiritually", desc: "Believing in a higher power and purpose." },
];

function Core_Values() {
  return (
    <section className="bg-cream text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10 items-start">
        <div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Our core values</h2>
          <p className="mt-4 text-lg">To educate a child:</p>
        </div>
        <div className="bg-white border-2 border-maroon rounded overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-maroon text-cream">
                <th scope="col" className="w-14 py-3 pl-5 font-semibold">
                  <span className="sr-only">Letter</span>
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">Value</th>
                <th scope="col" className="py-3 pr-5 font-semibold">What it means</th>
              </tr>
            </thead>
            <tbody>
              {coreValues.map((v) => (
                <tr key={v.key} className="border-t border-maroon/20 align-baseline">
                  <td className="py-4 pl-5 font-display text-3xl" aria-hidden="true">
                    {v.label}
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
