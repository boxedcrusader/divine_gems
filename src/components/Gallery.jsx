import React from "react";
import { motion } from "motion/react";
import PageHeader from "./PageHeader";
import PhotoSlot from "./PhotoSlot";
import { Reveal } from "./Reveal";
import { pin } from "../motion";
import { school } from "../school";

// The photos are pinned up one by one as each row scrolls into view.
function Gallery() {
  return (
    <>
      <PageHeader title="Gallery">
        <p className="text-lg leading-relaxed mt-6 max-w-xl">A look at a normal week at {school.name}.</p>
      </PageHeader>
      <main className="bg-white text-maroon px-4 sm:px-6 py-16">
        <Reveal as="ul" stagger={0.12} amount={0.1} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {school.gallery.map((label, i) => (
            <motion.li key={label} variants={pin} custom={i}>
              <div className="lift">
                <PhotoSlot label={label} />
              </div>
            </motion.li>
          ))}
        </Reveal>
      </main>
    </>
  );
}

export default Gallery;
