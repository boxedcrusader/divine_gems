import React from "react";
import { Link } from "react-router-dom";
import PhotoSlot from "./PhotoSlot";
import { school } from "../school";

function Home_About() {
  return (
    <section className="bg-cream text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 md:gap-16 items-center">
        <div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Small classes, known by name</h2>
          <p className="text-lg leading-relaxed mt-6 max-w-prose">
            Since {school.founded}, {school.name} has kept every class small, so teachers can see how each child is
            doing and help before anyone falls behind. Parents get a note home every week.
          </p>
          <Link to="/about" className="inline-flex items-center min-h-11 mt-4 font-semibold underline underline-offset-4">
            About the school
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <PhotoSlot label="A class at work" className="row-span-2 h-full min-h-72" />
          <PhotoSlot label="Pupils at play" className="aspect-square" />
          <PhotoSlot label="Graduation day" className="aspect-square" />
        </div>
      </div>
    </section>
  );
}

export default Home_About;
