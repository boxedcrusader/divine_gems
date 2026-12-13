import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import PhotoSlot from "./PhotoSlot";
import Core_Values from "./Core-Values";
import { school } from "../school";

function About() {
  return (
    <>
      <Navbar />
      <PageHeader title="About us" photo="The school building">
        <p className="text-lg leading-relaxed mt-6 max-w-xl">
          {school.fullName} has taught children in {school.area} since {school.founded}.
        </p>
      </PageHeader>

      <main>
        <section className="bg-white text-maroon py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-10 md:gap-16 items-start">
            <div>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">A word from our head teacher</h2>
              <div className="space-y-4 text-lg leading-relaxed mt-6 max-w-prose">
                {school.head.message.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <p className="mt-6">
                <span className="font-display text-2xl block">{school.head.name}</span>
                <span className="text-maroon-muted">{school.head.role}</span>
              </p>
            </div>
            <PhotoSlot label={`${school.head.role}'s portrait`} className="aspect-[4/5] max-w-sm" />
          </div>
        </section>

        <section className="bg-cream text-maroon py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 md:gap-16 items-center">
            <PhotoSlot label="A lesson in progress" />
            <div>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">What we want for every child</h2>
              <p className="text-lg leading-relaxed mt-6 max-w-prose">{school.vision}</p>
            </div>
          </div>
        </section>

        <Core_Values />
      </main>

      <Footer />
    </>
  );
}

export default About;
