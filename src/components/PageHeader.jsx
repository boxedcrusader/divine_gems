import React from "react";
import Tartan from "./Tartan";
import PhotoSlot from "./PhotoSlot";

// Inner page header: solid maroon, the title, and a photo slot beside it.
function PageHeader({ title, photo, children }) {
  return (
    <header className="on-maroon bg-maroon text-cream">
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid gap-8 items-center ${
          photo ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : ""
        }`}
      >
        <div>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">{title}</h1>
          {children}
        </div>
        {photo && <PhotoSlot label={photo} />}
      </div>
      <Tartan />
    </header>
  );
}

export default PageHeader;
