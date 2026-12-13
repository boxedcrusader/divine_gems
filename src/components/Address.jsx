import React from "react";
import { school } from "../school";

function Address() {
  return (
    <section className="bg-white text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10">
        <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">A word from our {school.head.role.toLowerCase()}</h2>
        <div className="space-y-4 text-lg leading-relaxed max-w-prose">
          {school.head.message.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <p className="pt-2">
            <span className="font-display text-2xl block">{school.head.name}</span>
            <span className="text-maroon-muted">{school.head.role}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Address;
