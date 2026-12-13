import React from "react";

function Address() {
  return (
    <section className="bg-white text-maroon py-16 px-4">
      <div className="text-center">
        <h2 className="text-4xl">Message from the Proprietress</h2>
        <hr className="border-t-4 border-yellow-200 w-72 max-w-full mx-auto mt-2" />
      </div>

      <div className="max-w-2xl mx-auto mt-10 space-y-4 text-lg leading-relaxed">
        <p>
          Divine Gems School, is passionate about providing quality education in a safe, warm, and supportive
          environment. Our goal is to foster the social, emotional, and academic growth of each student—educating the
          total child.
        </p>
        <p>
          To our students, we offer our support and guidance to help you excel. To our parents, we assure you that your
          child’s education is our top priority. To the community, we are committed to growing leaders who will make a
          positive impact.
        </p>
        <p>
          Thank you for considering Divine Gems School. We look forward to partnering with you in shaping the future.
        </p>
        <p className="font-semibold">Mrs. Faith Uzor</p>
      </div>
    </section>
  );
}

export default Address;
