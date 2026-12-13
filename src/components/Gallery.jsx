import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";

function Gallery() {
  return (
    <>
      <Navbar />

      <PageHeader title="Gallery" />
      <main className="bg-white text-maroon px-4 sm:px-6 py-16">
        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 max-w-6xl mx-auto">
          <figure>
            <img
            src="/nice_images/grad_pics.webp"
            alt=""
            width="1280"
            height="914"
            fetchPriority="high"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Pupils in graduation gowns</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/chess_club.webp"
            alt=""
            width="1280"
            height="914"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Chess club</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/look_up.webp"
            alt=""
            width="875"
            height="625"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Pupils looking up at the camera</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/3_kids_at_playground.webp"
            alt=""
            width="718"
            height="1080"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Three pupils at the playground</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/music_class.webp"
            alt=""
            width="810"
            height="990"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Music class</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/class_in_playground.webp"
            alt=""
            width="625"
            height="875"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">A class outdoors on the playground</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/lie_down.webp"
            alt=""
            width="1080"
            height="718"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Pupils lying in a circle on the playground</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/red_cross.webp"
            alt=""
            width="1156"
            height="770"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Red Cross activity</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/science_club.webp"
            alt=""
            width="1156"
            height="778"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">Science club</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/student_smilling.webp"
            alt=""
            width="625"
            height="875"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">A smiling pupil</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/student_smilling_2.webp"
            alt=""
            width="914"
            height="1280"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">A smiling pupil in a graduation cap</figcaption>
          </figure>
          <figure>
            <img
            src="/nice_images/student_walking.webp"
            alt=""
            width="625"
            height="875"
            loading="lazy"
            className="rounded w-full aspect-[4/3] object-cover"
          />
            <figcaption className="mt-3 font-semibold">A pupil walking to class</figcaption>
          </figure>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Gallery;
