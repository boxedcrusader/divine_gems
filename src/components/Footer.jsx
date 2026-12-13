import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import Tartan from "./Tartan";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/admission", label: "Admission" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const linkClass = "inline-flex items-center gap-2 min-h-11 hover:underline hover:text-yellow-200";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-maroon bg-maroon text-cream">
      <Tartan />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="font-display text-2xl mb-2">Divine Gems School</h2>
          <p className="font-display text-yellow-200 mb-3">Show us the light</p>
          <p className="text-sm leading-relaxed">
            Building confident, disciplined, and self-reliant learners in a nurturing academic environment.
          </p>
        </div>

        <div>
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
        </div>

        <div>
          <h2 className="font-display text-xl mb-2">Contact</h2>
          <ul className="text-sm">
            <li className="flex gap-2 py-2">
              <MapPin size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
              12, Ado-odo Street, Cement Bus-stop, Onilekere Ikeja Lagos
            </li>
            <li>
              <a href="tel:+2348039339004" className={linkClass}>
                <Phone size={18} aria-hidden="true" />
                +234 803 933 9004
              </a>
            </li>
            <li>
              <a href="https://chat.whatsapp.com/IWdegKOk0z426qh8x0xIwN?mode=ac_t" className={linkClass}>
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp info desk
              </a>
            </li>
            <li>
              <a href="mailto:divinegemsschool@gmail.com" className={linkClass}>
                <Mail size={18} aria-hidden="true" />
                divinegemsschool@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 text-center border-t border-yellow-200/40 mt-10 pt-4 text-sm">
        © {year} Divine Gems School. All rights reserved.
        <div className="text-xs mt-2">
          Developed by{" "}
          <a
            href="https://my-site-7lef.vercel.app/"
            className="inline-flex items-center min-h-11 hover:underline text-yellow-200"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bashir Muhammed N.
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
