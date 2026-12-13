import React from "react";

const testimonials = [
  {
    name: "Mrs. Amina Lawal",
    text: "Divine Gems has been a blessing. My child is more confident and happy to go to school every day.",
  },
  { name: "Mr. Tunde Adeyemi", text: "We’ve seen great improvement in our son’s academics and character." },
  { name: "Fatima Yusuf (Student)", text: "I love how the teachers care about us. It feels like family." },
  {
    name: "Mrs. Ifeoma Okeke",
    text: "The environment is so nurturing. I’m truly impressed with their approach to education.",
  },
  { name: "Mr. Bello Hassan", text: "Discipline and love — Divine Gems has struck the perfect balance." },
];

function Testimonials() {
  return (
    <section className="on-maroon bg-maroon text-cream py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-4xl md:text-5xl">Testimonials</h2>
        <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="h-full bg-cream text-maroon rounded p-6 flex flex-col justify-between gap-6">
                <blockquote className="text-lg leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="font-semibold">{t.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
