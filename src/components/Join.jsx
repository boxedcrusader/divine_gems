import React from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

function Join() {
  return (
    <div className="on-maroon flex items-center justify-center gap-16 px-8 py-16 flex-wrap bg-maroon/70 text-cream">
      <div className="max-w-xl flex flex-col gap-6">
        <div>
          <h1 className="text-6xl sm:text-7xl font-bold leading-tight">Divine Gems School</h1>
          <hr className="border-t-4 border-yellow-200 w-72 mt-2" />
        </div>
        <p className="text-lg font-semibold">Nursery and primary school in Onilekere, Ikeja, Lagos.</p>
        <p className="text-xl leading-relaxed">
          We create opportunities for academic growth in a supportive environment. Our goal is to build confident,
          disciplined, and self-reliant learners.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admission"
            className="inline-flex items-center min-h-12 bg-white text-maroon px-5 font-semibold rounded shadow hover:bg-yellow-100 active:translate-y-px transition-transform"
          >
            See how admission works
          </Link>
          <a
            href="tel:+2348039339004"
            className="inline-flex items-center gap-2 min-h-12 border-2 border-cream px-5 font-semibold rounded hover:bg-cream/10 active:translate-y-px transition-transform"
          >
            <Phone size={20} aria-hidden="true" />
            Call the school
          </a>
        </div>
      </div>
      <div className="max-w-sm w-full">
        <img
          src="/nice_images/lie_down.webp"
          alt="Pupils lying in a circle on the school's playground"
          width="1080"
          height="718"
          className="w-full h-auto rounded shadow-lg"
        />
      </div>
    </div>
  );
}

export default Join;
