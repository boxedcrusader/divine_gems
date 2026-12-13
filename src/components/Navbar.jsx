import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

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
    <nav className="on-maroon sticky top-0 z-50 bg-maroon text-cream border-b-4 border-b-yellow-200" aria-label="Main">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-8 h-20 gap-12 md:gap-20">
        <Link to="/" className="inline-flex items-center">
          <img
            src="/logo.jpg"
            alt="Divine Gems School home"
            width="493"
            height="652"
            className="h-16 md:h-20 w-auto object-contain rounded-xl"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-10 text-lg font-semibold">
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
        <div id="mobile-menu" className="md:hidden px-4 pb-4 flex flex-col text-lg font-semibold divide-y-2 divide-yellow-200">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass} onClick={() => setIsOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
