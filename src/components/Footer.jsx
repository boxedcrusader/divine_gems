import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { motion } from "motion/react";
import Tartan from "./Tartan";
import { Reveal } from "./Reveal";
import { rise } from "../motion";
import { school, builder } from "../school";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/admission", label: "Admission" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const linkClass = "inline-flex items-center gap-2 min-h-11 hover:underline hover:text-yellow-200";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-maroon bg-maroon text-cream">
      <Tartan direction={-1} />
      <Reveal stagger={0.12} className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div variants={rise}>
          <h2 className="font-display text-2xl mb-2">{school.name}</h2>
          <p className="font-display text-yellow-200 mb-3">{school.motto}</p>
          <p className="text-sm leading-relaxed">Nursery and primary school in {school.area}.</p>
        </motion.div>

        <motion.div variants={rise}>
          <h2 className="font-display text-xl mb-2">Quick links</h2>
          <ul className="text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={rise}>
          <h2 className="font-display text-xl mb-2">Contact</h2>
          <ul className="text-sm">
            <li className="flex gap-2 py-2">
              <MapPin size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
              {school.address}
            </li>
            <li className="flex gap-2 py-2">
              <Clock size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
              {school.hours}
            </li>
            <li>
              <a href={`tel:${school.phone.tel}`} className={linkClass}>
                <Phone size={18} aria-hidden="true" />
                {school.phone.display}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${school.whatsapp.number}`} className={linkClass}>
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp {school.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${school.email}`} className={linkClass}>
                <Mail size={18} aria-hidden="true" />
                {school.email}
              </a>
            </li>
          </ul>
        </motion.div>
      </Reveal>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 text-center border-t border-yellow-200/40 mt-10 pt-4 text-sm">
        © {year} {school.name}. A demo website.
        <div className="text-xs mt-2">
          Designed and built by{" "}
          <a
            href={builder.url}
            className="inline-flex items-center min-h-11 hover:underline text-yellow-200"
            target="_blank"
            rel="noopener noreferrer"
          >
            {builder.name}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
