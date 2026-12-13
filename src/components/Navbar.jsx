import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Crest from "./Crest";
import DemoBanner from "./DemoBanner";
import { school } from "../school";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/admission", label: "Admission" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

// NavLink sets aria-current="page" on the active link; the underline marks it visually too.
const linkClass = ({ isActive }) =>
  `inline-flex items-center min-h-11 underline-offset-8 decoration-2 decoration-yellow-200 hover:underline ${
    isActive ? "underline" : ""
  }`;

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
    <DemoBanner />
    <nav className="on-maroon sticky top-0 z-50 bg-maroon text-cream border-b-2 border-b-yellow-200" aria-label="Main">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 h-20 gap-12">
        <Link to="/" className="inline-flex items-center gap-3" aria-label={`${school.name} home`}>
          <Crest className="h-14 w-auto" />
          <span className="font-display text-lg md:text-xl leading-tight">{school.name}</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 text-base font-semibold">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-12 h-12 -mr-2 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={32} aria-hidden="true" /> : <Menu size={32} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div id="mobile-menu" className="drop-in md:hidden px-4 pb-4 flex flex-col text-lg font-semibold divide-y-2 divide-yellow-200">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass} onClick={() => setIsOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
    </>
  );
}

export default Navbar;
