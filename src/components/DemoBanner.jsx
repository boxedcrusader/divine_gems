import React from "react";
import { school, builder } from "../school";

// Shown on every page so nobody mistakes the demo for a real school.
function DemoBanner() {
  return (
    <div className="bg-yellow-200 text-maroon text-sm">
      <p className="max-w-6xl mx-auto px-4 sm:px-6 py-1">
        Demo website. {school.name} is a fictional school, and every name, number and photo here is a placeholder.{" "}
        <a href={builder.url} className="font-semibold underline underline-offset-2 inline-flex items-center min-h-11">
          Get a site like this for your school
        </a>
      </p>
    </div>
  );
}

export default DemoBanner;
