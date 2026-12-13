import React from "react";

function Home_About() {
  return (
    <section className="bg-white text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 md:gap-16 items-center">
        <div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Be a part of our academic success story</h2>
          <p className="text-lg leading-relaxed mt-6 max-w-prose">
            Divine gems aims to build a strong academic foundation, guiding students from early stages to advanced
            studies. Our holistic approach ensures each student is ready for higher education and future careers.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="/nice_images/student_walking.webp"
            alt="A pupil walking to class"
            width="625"
            height="875"
            loading="lazy"
            className="row-span-2 w-full h-full object-cover rounded"
          />
          <img
            src="/nice_images/student_smilling_2.webp"
            alt="A smiling pupil in a graduation cap"
            width="914"
            height="1280"
            loading="lazy"
            className="w-full aspect-square object-cover rounded"
          />
          <img
            src="/nice_images/grad_pics.webp"
            alt="Pupils in graduation gowns"
            width="1280"
            height="914"
            loading="lazy"
            className="w-full aspect-square object-cover rounded"
          />
        </div>
      </div>
    </section>
  );
}

export default Home_About;
