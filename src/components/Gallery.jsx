import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import PhotoSlot from "./PhotoSlot";
import { school } from "../school";

function Gallery() {
  return (
    <>
      <Navbar />
      <PageHeader title="Gallery">
        <p className="text-lg leading-relaxed mt-6 max-w-xl">A look at a normal week at {school.name}.</p>
      </PageHeader>
      <main className="bg-white text-maroon px-4 sm:px-6 py-16">
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {school.gallery.map((label) => (
            <li key={label}>
              <PhotoSlot label={label} />
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}

export default Gallery;
