import React from "react";
import { Link } from "react-router-dom";
import { school } from "../school";

// The four things parents ask first, answered right under the hero.
function KeyFacts() {
  const facts = [
    { label: "Ages", value: "1 to 11" },
    { label: "Classes", value: "Crèche to Primary 6" },
    { label: "School day", value: "7:30am to 2:00pm" },
    { label: "Next entrance exam", value: school.nextExamShort, link: "/admission" },
  ];
  return (
    <section aria-label="Key facts" className="bg-white text-maroon">
      <dl className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {facts.map((f) => (
          <div key={f.label} className="border-t-4 border-maroon pt-4">
            <dt className="text-maroon-muted">{f.label}</dt>
            <dd className="font-display text-2xl md:text-3xl mt-1 leading-tight">
              {f.link ? (
                <Link to={f.link} className="inline-flex items-center min-h-11 underline decoration-2 underline-offset-4 decoration-yellow-200 hover:decoration-maroon">
                  {f.value}
                </Link>
              ) : (
                f.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default KeyFacts;
