// Every fact on the site comes from this file. This is a demo: the school,
// people, numbers and dates are made up. To build a real school's site from
// it, replace these values with the school's own and swap each photo slot
// for one of its photos.

const formPrice = "₦5,000";
const nextExam = "Saturday 16 January 2027";

export const school = {
  // Set to false for a real school: the contact form then opens WhatsApp.
  demo: true,

  name: "Lumen Hill School",
  fullName: "Lumen Hill Nursery and Primary School",
  motto: "Every child a light",
  area: "Ikeja, Lagos",
  summary:
    "A strong start in reading, numbers and character, in small classes where every teacher knows your child by name.",
  founded: "2015",

  // Obviously fake numbers and a reserved example email, so nobody real gets the calls.
  phone: { display: "+234 000 000 0000", tel: "+2340000000000" },
  whatsapp: { display: "+234 000 000 0001", number: "2340000000001" },
  email: "hello@example.com",
  address: "12 Sample Street, Ikeja, Lagos",

  hours: "Monday to Friday, 7:30am to 2:00pm",
  afterSchool: "After-school care until 4:00pm",
  nextExam,
  nextExamShort: "16 January",
  formPrice,

  classes: [
    { name: "Crèche", ages: "1 to 2", fee: "₦120,000" },
    { name: "Nursery 1 and 2", ages: "3 to 5", fee: "₦150,000" },
    { name: "Primary 1 to 3", ages: "6 to 8", fee: "₦180,000" },
    { name: "Primary 4 to 6", ages: "9 to 11", fee: "₦200,000" },
  ],

  values: [
    { letter: "C", title: "Curiosity", desc: "We ask questions and go looking for the answers." },
    { letter: "R", title: "Respect", desc: "We listen, take turns and look after our things." },
    { letter: "D", title: "Discipline", desc: "We finish what we start, and we finish it on time." },
    { letter: "K", title: "Kindness", desc: "We help the child sitting next to us." },
    { letter: "E", title: "Excellence", desc: "We do our best work, then make it better." },
  ],

  admissionSteps: [
    { title: "Buy the application form", desc: `From the school office, for ${formPrice}. It covers the entrance exam.` },
    { title: "Bring your child for the entrance exam", desc: `The next one is on ${nextExam}. Walk-in exams run on school days.` },
    { title: "Get your child's placement", desc: "We place your child in the right class and send you the result within a week." },
    { title: "Pay the first term's fees", desc: "Then collect the uniform list and your child's resumption date." },
  ],

  requirements: [
    "Two passport photographs of the child",
    "Birth certificate",
    "Last school report (for Primary classes)",
    "Valid ID card of a parent or guardian",
    "Writing materials for the exam",
  ],

  examScope: [
    { subject: "Mathematics", topics: "Numbers, shapes and reasoning" },
    { subject: "English", topics: "Reading, comprehension and speaking" },
  ],

  head: {
    name: "Mrs. Adaeze Okafor",
    role: "Head teacher",
    message: [
      "Thank you for looking at Lumen Hill. We are a small school on purpose: our classes stay small so that every child is seen, heard and helped.",
      "Come and visit on any school day. Sit in a class, meet the teachers and ask us anything. That is the best way to know if we are right for your child.",
    ],
  },

  vision:
    "Every child leaves Lumen Hill able to read well, reason with numbers, speak with confidence and treat other people kindly.",

  // Labelled as sample reviews on the page; attributed by class, not by invented names.
  testimonials: [
    { text: "My daughter reads to us every evening now. Her teacher sends a note home every week.", by: "Parent, Primary 2" },
    { text: "The small classes made the difference. He was shy, and now he answers questions in assembly.", by: "Parent, Nursery 2" },
    { text: "We always know what is happening. The school replies on WhatsApp the same day.", by: "Parent, Primary 5" },
  ],

  gallery: [
    "Morning assembly",
    "Science club",
    "Music class",
    "Inter-house sports",
    "Graduation day",
    "Reading corner",
  ],
};

export const builder = {
  name: "Bashir Muhammed N.",
  url: "https://my-site-7lef.vercel.app/business",
};
