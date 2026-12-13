import React from "react";

// Shown all at once instead of an auto-rotating carousel, which moved every
// 3 seconds before most people could finish a quote.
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
    <section className="relative">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/nice_images/look_up.webp')", zIndex: -1 }}
      />
      <div className="on-maroon px-4 py-24 bg-maroon/70 text-cream">
        <h2 className="text-4xl font-bold text-center mb-10">Testimonials</h2>
        <ul className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="h-full bg-cream text-maroon rounded-xl shadow-lg p-6 flex flex-col justify-between gap-4">
                <blockquote className="text-lg">“{t.text}”</blockquote>
                <figcaption className="font-bold">{t.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
