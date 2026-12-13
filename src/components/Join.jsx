import React from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Tartan from "./Tartan";
import Crest from "./Crest";
import { school } from "../school";

function Join() {
  return (
    <section className="on-maroon bg-maroon text-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-10 items-center">
        <div>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[1.02]">{school.name}</h1>
          <p className="font-display text-2xl md:text-3xl text-yellow-200 mt-4">{school.motto}</p>
          <p className="mt-8 font-semibold text-lg">Nursery and primary school in {school.area}.</p>
          <p className="mt-3 text-lg leading-relaxed max-w-xl">{school.summary}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/admission"
              className="inline-flex items-center min-h-12 bg-cream text-maroon px-6 font-semibold rounded hover:bg-yellow-200 active:translate-y-px transition-transform"
            >
              See how admission works
            </Link>
            <a
              href={`tel:${school.phone.tel}`}
              className="inline-flex items-center gap-2 min-h-12 border-2 border-cream px-6 font-semibold rounded hover:bg-cream/10 active:translate-y-px transition-transform"
            >
              <Phone size={20} aria-hidden="true" />
              Call the school
            </a>
          </div>
        </div>
        <Crest className="w-48 md:w-full max-w-xs mx-auto" title={`${school.name} crest`} />
      </div>
      <Tartan />
    </section>
  );
}

export default Join;
