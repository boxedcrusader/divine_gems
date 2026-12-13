import React from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Tartan from "./Tartan";

function Join() {
  return (
    <section className="on-maroon bg-maroon text-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-10 items-center">
        <div>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[1.02]">Divine Gems School</h1>
          {/* The school's motto, from its crest. */}
          <p className="font-display text-2xl md:text-3xl text-yellow-200 mt-4">Show us the light</p>
          <p className="mt-8 font-semibold text-lg">Nursery and primary school in Onilekere, Ikeja, Lagos.</p>
          <p className="mt-3 text-lg leading-relaxed max-w-xl">
            We create opportunities for academic growth in a supportive environment. Our goal is to build confident,
            disciplined, and self-reliant learners.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/admission"
              className="inline-flex items-center min-h-12 bg-cream text-maroon px-6 font-semibold rounded hover:bg-yellow-200 active:translate-y-px transition-transform"
            >
              See how admission works
            </Link>
            <a
              href="tel:+2348039339004"
              className="inline-flex items-center gap-2 min-h-12 border-2 border-cream px-6 font-semibold rounded hover:bg-cream/10 active:translate-y-px transition-transform"
            >
              <Phone size={20} aria-hidden="true" />
              Call the school
            </a>
          </div>
        </div>
        <img
          src="/nice_images/lie_down.webp"
          alt="Pupils lying in a circle on the school's playground"
          width="1080"
          height="718"
          fetchPriority="high"
          className="w-full aspect-[4/3] object-cover rounded border-4 border-cream"
        />
      </div>
      <Tartan />
    </section>
  );
}

export default Join;
