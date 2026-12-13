import React from "react";
import Tartan from "./Tartan";

// Inner page header: solid maroon with the photo shown clear beside the title,
// in place of the old darkened photo banners.
function PageHeader({ title, image, alt, width, height, children }) {
  return (
    <header className="on-maroon bg-maroon text-cream">
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid gap-8 items-center ${
          image ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : ""
        }`}
      >
        <div>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">{title}</h1>
          {children}
        </div>
        {image && (
          <img
            src={image}
            alt={alt}
            width={width}
            height={height}
            fetchPriority="high"
            className="w-full aspect-[4/3] object-cover rounded border-4 border-cream"
          />
        )}
      </div>
      <Tartan />
    </header>
  );
}

export default PageHeader;
