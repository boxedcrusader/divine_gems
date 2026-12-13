import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Gallery() {
  return (
    <>
      <Navbar />

      <div className="bg-white text-maroon px-4 md:px-16 py-20 text-center">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-semibold">Gallery</h1>
          <hr className="border-t-4 border-yellow-200 w-36 mx-auto mt-4" />
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          <img
            src="/nice_images/grad_pics.webp"
            alt="Pupils in graduation gowns"
            width="1280"
            height="914"
            fetchPriority="high"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/chess_club.webp"
            alt="Chess club"
            width="1280"
            height="914"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/look_up.webp"
            alt="Pupils looking up at the camera"
            width="875"
            height="625"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/3_kids_at_playground.webp"
            alt="Three pupils at the playground"
            width="718"
            height="1080"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/music_class.webp"
            alt="Music class"
            width="810"
            height="990"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/class_in_playground.webp"
            alt="A class outdoors on the playground"
            width="625"
            height="875"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/lie_down.webp"
            alt="Pupils lying in a circle on the playground"
            width="1080"
            height="718"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/red_cross.webp"
            alt="Red Cross activity"
            width="1156"
            height="770"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/science_club.webp"
            alt="Science club"
            width="1156"
            height="778"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/student_smilling.webp"
            alt="A smiling pupil"
            width="625"
            height="875"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/student_smilling_2.webp"
            alt="A smiling pupil in a graduation cap"
            width="914"
            height="1280"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
          <img
            src="/nice_images/student_walking.webp"
            alt="A pupil walking to class"
            width="625"
            height="875"
            loading="lazy"
            className="rounded-lg shadow-md w-full aspect-[4/3] object-cover"
          />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Gallery;
