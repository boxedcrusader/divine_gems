import React from "react";

// All six values are visible at once: the old version hid them behind hover,
// which phones can't do.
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
    <section className="on-maroon bg-maroon text-cream py-16 px-4">
      <div className="text-center">
        <h2 className="text-4xl">Our Core Values</h2>
        <hr className="border-t-2 border-yellow-200 w-20 mx-auto mt-2 rounded" />
        <p className="mt-4">To educate a child:</p>
      </div>
      <ul className="max-w-5xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
        {coreValues.map((v) => (
          <li key={v.key} className="flex gap-4 items-start">
            <span
              className="shrink-0 w-12 h-12 flex items-center justify-center bg-cream rounded-full text-maroon font-bold text-lg"
              aria-hidden="true"
            >
              {v.label}
            </span>
            <div>
              <h3 className="font-bold text-lg">{v.title}</h3>
              <p className="text-sm mt-1 leading-relaxed">{v.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Core_Values;
