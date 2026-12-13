import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

// The school's WhatsApp line. The old form had nowhere to send messages, so
// "Send" only reloaded the page; it now opens WhatsApp with the message typed in.
const WHATSAPP_NUMBER = "2347064156326";

const fieldClass =
  "w-full p-3 border border-gray-500 rounded-md bg-white focus-visible:outline-3 focus-visible:outline-maroon aria-[invalid=true]:border-red-700";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const check = (field, value) => {
    const text = field === "name" ? "Enter your name so the school knows who is writing." : "Write your message first.";
    setErrors((e) => ({ ...e, [field]: value.trim() ? "" : text }));
    return Boolean(value.trim());
  };

  const send = (event) => {
    event.preventDefault();
    const okName = check("name", name);
    const okMessage = check("message", message);
    if (!okName || !okMessage) return;
    const text = `Hello Divine Gems School, my name is ${name.trim()}.\n\n${message.trim()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <>
      <Navbar />

      <div className="relative text-white text-center py-24 px-4">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/nice_images/student_smilling.webp')", zIndex: -2 }}
        />
        <div className="absolute inset-0 bg-maroon/70 z-[-1]" />
        <h1 className="text-4xl md:text-6xl font-semibold drop-shadow-md">Contact Us</h1>
        <hr className="border-t-4 border-yellow-200 w-36 mx-auto mt-4" />
      </div>

      <div className="bg-white text-maroon px-4 md:px-16 py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact details come first on phones: most parents want to call or chat. */}
          <div className="space-y-4 order-first md:order-last">
            <h2 className="text-2xl font-bold">Get in Touch</h2>
            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:+2348039339004" className="underline underline-offset-4 inline-flex items-center min-h-11">
                +234 803 933 9004
              </a>
            </p>
            <p>
              <strong>WhatsApp line:</strong>{" "}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="underline underline-offset-4 inline-flex items-center min-h-11"
              >
                +234 706 415 6326
              </a>
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:divinegemsschool@gmail.com"
                className="underline underline-offset-4 inline-flex items-center min-h-11 break-all"
              >
                divinegemsschool@gmail.com
              </a>
            </p>
            <p>
              <strong>Info desk:</strong>{" "}
              <a
                href="https://chat.whatsapp.com/IWdegKOk0z426qh8x0xIwN?mode=ac_t"
                className="underline underline-offset-4 inline-flex items-center min-h-11"
              >
                Join the WhatsApp group
              </a>
            </p>
            <p>
              <strong>Facebook:</strong>{" "}
              <a
                href="https://www.facebook.com/divinegemsschool"
                className="underline underline-offset-4 inline-flex items-center min-h-11"
              >
                Divine Gems School page
              </a>
            </p>
            <p>
              <strong>Address:</strong> 12, Ado-odo Street, Cement Bus-stop, Onilekere Ikeja Lagos
            </p>
            <iframe
              title="Map showing Divine Gems Nursery and Primary School"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1984.3969789854144!2d3.3172123!3d6.6029221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b9116112c99c3%3A0x11851d0a5a38e8d!2sDivine%20Gems%20Nursery%20and%20Primary%20School!5e0!3m2!1sen!2sng!4v1713360543907!5m2!1sen!2sng"
              className="w-full h-64 rounded-md shadow-md mt-2"
              loading="lazy"
            ></iframe>
          </div>

          <form className="space-y-6" onSubmit={send} noValidate>
            <div>
              <h2 className="text-2xl font-bold">Send a Message</h2>
              <p className="mt-2 text-gray-700">This opens WhatsApp with your message ready to send to the school.</p>
            </div>
            <div>
              <label htmlFor="name" className="block font-semibold mb-2">
                Your name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
            </div>
            <div>
              <label htmlFor="message" className="block font-semibold mb-2">
                Your message
              </label>
              <textarea
                id="message"
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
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
            </div>
            <button
              type="submit"
              className="min-h-12 bg-maroon text-cream px-6 rounded shadow-md hover:bg-maroon-hover active:translate-y-px transition-transform cursor-pointer"
            >
              Send on WhatsApp
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
