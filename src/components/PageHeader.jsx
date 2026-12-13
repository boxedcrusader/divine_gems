import React from "react";
import Tartan from "./Tartan";
import PhotoSlot from "./PhotoSlot";
import RiseWords from "./RiseWords";

// Inner page header: solid maroon, the title, and a photo slot beside it.
// When the page opens the title's words rise, the text follows and the photo
// slides in from the side.
function PageHeader({ title, photo, children }) {
  return (
    <header className="on-maroon bg-maroon text-cream">
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid gap-8 items-center ${
          photo ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : ""
        }`}
      >
        <div>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">
            <RiseWords text={title} delay={0.05} step={0.1} />
          </h1>
          <div className="fade-up" style={{ "--delay": "0.35s" }}>
            {children}
          </div>
        </div>
        {photo && (
          <div className="slide-in" style={{ "--delay": "0.25s" }}>
            <PhotoSlot label={photo} />
          </div>
        )}
      </div>
      <Tartan />
    </header>
  );
}

export default PageHeader;
