import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";

function About() {
  return (
    <>
      <Navbar />
      <PageHeader
        title="About us"
        image="/nice_images/class_in_playground.webp"
        alt="A class outdoors on the playground"
        width="625"
        height="875"
      />

      <main>
        {/* Director's message */}
        <section className="bg-white text-maroon py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-10 md:gap-16 items-start">
            <div>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Message from the director</h2>
              <p className="text-lg leading-relaxed mt-6 max-w-prose">
                At Divine Gems School, we’re not just building a foundation for learning – we’re igniting a spark for
                life! As director, I’m thrilled to lead a team of passionate educators who share a common vision: to
                empower students to shine. Our nurturing environment, combined with academic rigour and moral guidance,
                sets our students up for success. From accelerated progress to external wins, our achievements speak
                for themselves. Join us on this journey of discovery and growth.
              </p>
              <p className="text-lg leading-relaxed mt-4 max-w-prose">
                Let’s unlock your child’s full potential and shape the leaders of tomorrow!
              </p>
              <p className="font-display text-2xl mt-6">Nic Uzor</p>
            </div>
            <img
              src="/profile.jpg"
              alt="Nic Uzor, Director of Divine Gems School"
              width="1020"
              height="1280"
              loading="lazy"
              className="w-full max-w-sm rounded border-4 border-cream"
            />
          </div>
        </section>

        {/* Vision statement */}
        <section className="bg-cream text-maroon py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 md:gap-16 items-center">
            <img
              src="/nice_images/chess_club.webp"
              alt="Chess club"
              width="1280"
              height="914"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded"
            />
            <div>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Vision statement</h2>
              <p className="text-lg leading-relaxed mt-6 max-w-prose">
                To provide education in a safe, warm, and supportive atmosphere and to foster individuals’ social,
                emotional, and academic growth, we create an environment where every learner feels valued, respected,
                and empowered. Our classrooms are designed to nurture curiosity and creativity, with educators who are
                not only passionate about teaching but also committed to understanding each student’s unique needs.
                Beyond academics, we prioritize emotional well-being through mentorship, open communication, and
                inclusive practices that help build confidence and resilience. By cultivating a culture of kindness,
                collaboration, and high expectations, we prepare students to thrive both in school and in life.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;
