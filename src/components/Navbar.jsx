import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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

// NavLink sets aria-current="page" on the active link. On desktop the yellow
// mark under it slides to the new link when the page changes; hovering a
// link draws a fainter line under it (.nav-link in index.css).
function DesktopLink({ to, label }) {
  return (
    <NavLink to={to} end className="nav-link relative inline-flex items-center min-h-11">
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <motion.span
              layoutId="nav-mark"
              className="absolute inset-x-0 bottom-1.5 h-0.5 bg-yellow-200"
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
            />
          )}
        </>
      )}
    </NavLink>
  );
}

const menu = {
  hidden: { opacity: 0, y: -8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, staggerChildren: 0.05, delayChildren: 0.05 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};
const menuItem = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25, ease: [0.2, 0.8, 0.2, 1] } },
};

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
              <DesktopLink key={l.to} {...l} />
            ))}
          </div>

          {/* Mobile menu button: the icon turns as it swaps */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-12 h-12 -mr-2 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "open"}
                className="inline-flex"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                {isOpen ? <X size={32} aria-hidden="true" /> : <Menu size={32} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu: drops in, then the links slide in one after another */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              className="md:hidden px-4 pb-4 flex flex-col text-lg font-semibold divide-y-2 divide-yellow-200"
              variants={menu}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              {links.map((l) => (
                <motion.div key={l.to} variants={menuItem}>
                  <NavLink
                    to={l.to}
                    end
                    className={({ isActive }) =>
                      `flex items-center min-h-12 underline-offset-8 decoration-2 decoration-yellow-200 ${isActive ? "underline" : ""}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

export default Navbar;
