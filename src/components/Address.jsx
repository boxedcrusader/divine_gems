import React from "react";

function Address() {
  return (
    <section className="bg-white text-maroon py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-10">
        <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">Message from the proprietress</h2>
        <div className="space-y-4 text-lg leading-relaxed max-w-prose">
          <p>
            Divine Gems School, is passionate about providing quality education in a safe, warm, and supportive
            environment. Our goal is to foster the social, emotional, and academic growth of each student—educating the
            total child.
          </p>
          <p>
            To our students, we offer our support and guidance to help you excel. To our parents, we assure you that
            your child’s education is our top priority. To the community, we are committed to growing leaders who will
            make a positive impact.
          </p>
          <p>
            Thank you for considering Divine Gems School. We look forward to partnering with you in shaping the future.
          </p>
          <p className="font-display text-2xl pt-2">Mrs. Faith Uzor</p>
        </div>
      </div>
    </section>
  );
}

export default Address;
