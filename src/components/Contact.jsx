import React, { useState } from "react";
import { motion } from "motion/react";
import PageHeader from "./PageHeader";
import { Reveal } from "./Reveal";
import { pin, rise } from "../motion";
import PhotoSlot from "./PhotoSlot";
import { school } from "../school";

const fieldClass =
  "w-full p-3 border border-gray-500 rounded-md bg-white focus-visible:outline-3 focus-visible:outline-maroon aria-[invalid=true]:border-red-700";

const linkClass = "underline underline-offset-4 inline-flex items-center min-h-11";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const check = (field, value) => {
    const text = field === "name" ? "Enter your name so the school knows who is writing." : "Write your message first.";
    setErrors((e) => ({ ...e, [field]: value.trim() ? "" : text }));
    return Boolean(value.trim());
  };

  // Clear a field's error as soon as the parent types, so the layout doesn't shift
  // under their finger when they tap Send.
  const edit = (field, setter) => (e) => {
    setter(e.target.value);
    if (errors[field] && e.target.value.trim()) setErrors((er) => ({ ...er, [field]: "" }));
  };

  const send = (event) => {
    event.preventDefault();
    const okName = check("name", name);
    const okMessage = check("message", message);
    if (!okName || !okMessage) return;
    // In the demo the number is fake, so show what would happen instead of opening WhatsApp.
    if (school.demo) {
      setSent(true);
      return;
    }
    const text = `Hello ${school.name}, my name is ${name.trim()}.\n\n${message.trim()}`;
    window.open(`https://wa.me/${school.whatsapp.number}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <>
      <PageHeader title="Contact us" photo="The school gate">
        <p className="text-lg leading-relaxed mt-6 max-w-xl">{school.hours}. Visit on any school day.</p>
      </PageHeader>

      <div className="bg-white text-maroon px-4 sm:px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact details come first on phones: most parents want to call or chat. */}
          <Reveal stagger={0.08} className="space-y-3 order-first md:order-last">
            <motion.h2 variants={rise} className="font-display text-3xl md:text-4xl">Get in touch</motion.h2>
            <motion.p variants={rise}>
              <strong>Phone:</strong>{" "}
              <a href={`tel:${school.phone.tel}`} className={linkClass}>
                {school.phone.display}
              </a>
            </motion.p>
            <motion.p variants={rise}>
              <strong>WhatsApp:</strong>{" "}
              <a href={`https://wa.me/${school.whatsapp.number}`} className={linkClass}>
                {school.whatsapp.display}
              </a>
            </motion.p>
            <motion.p variants={rise}>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${school.email}`} className={`${linkClass} break-all`}>
                {school.email}
              </a>
            </motion.p>
            <motion.p variants={rise}>
              <strong>Address:</strong> {school.address}
            </motion.p>
            <motion.p variants={rise}>
              <strong>Hours:</strong> {school.hours}. {school.afterSchool}.
            </motion.p>
            <PhotoSlot label="Map to the school" className="aspect-[16/9] mt-4" variants={pin} custom={1} />
          </Reveal>

          <Reveal as="form" stagger={0.1} className="space-y-6" onSubmit={send} noValidate>
            <motion.div variants={rise}>
              <h2 className="font-display text-3xl md:text-4xl">Send a message</h2>
              <p className="mt-2 text-maroon-muted">This opens WhatsApp with your message ready to send to the school.</p>
            </motion.div>
            <motion.div variants={rise}>
              <label htmlFor="name" className="block font-semibold mb-2">
                Your name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={edit("name", setName)}
                onBlur={() => name && check("name", name)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={fieldClass}
              />
              {errors.name && (
                <p id="name-error" className="mt-2 text-sm text-red-700">
                  {errors.name}
                </p>
              )}
            </motion.div>
            <motion.div variants={rise}>
              <label htmlFor="message" className="block font-semibold mb-2">
                Your message
              </label>
              <textarea
                id="message"
                rows="5"
                value={message}
                onChange={edit("message", setMessage)}
                onBlur={() => message && check("message", message)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={fieldClass}
              />
              {errors.message && (
                <p id="message-error" className="mt-2 text-sm text-red-700">
                  {errors.message}
                </p>
              )}
            </motion.div>
            <motion.div variants={rise}>
            <button
              type="submit"
              className="btn btn-maroon"
            >
              Send on WhatsApp
            </button>
            </motion.div>
            {sent && (
              <p role="status" className="drop-in border-2 border-dashed border-maroon/40 rounded p-4 bg-cream">
                Demo: on a real school’s site, this opens WhatsApp with your message ready to send to the school.
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </>
  );
}

export default Contact;
