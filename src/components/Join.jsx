import React, { useRef, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Tartan from "./Tartan";
import BlazerPocket from "./BlazerPocket";
import RiseWords from "./RiseWords";
import { school } from "../school";

// Two columns only from 768px up; on a phone the pocket sits under the text,
// where a drift would push it into the next section.
const wideQuery = "(min-width: 768px)";
const subscribe = (cb) => {
  const mq = window.matchMedia(wideQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const isWide = () => window.matchMedia(wideQuery).matches;

// The hero. The words rise in while the pocket is woven and sewn beside them;
// on a laptop, as the page scrolls, the pocket drifts down a little slower
// than the text.
function Join() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const wide = useSyncExternalStore(subscribe, isWide, () => true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} className="on-maroon bg-maroon text-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-10 items-center">
        <div>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[1.02]">
            <RiseWords text={school.name} delay={0.1} />
          </h1>
          <p className="fade-up font-display text-2xl md:text-3xl text-yellow-200 mt-4" style={{ "--delay": "0.45s" }}>
            {school.motto}
          </p>
          <p className="fade-up mt-8 font-semibold text-lg" style={{ "--delay": "0.6s" }}>
            Nursery and primary school in {school.area}.
          </p>
          <p className="fade-up mt-3 text-lg leading-relaxed max-w-xl" style={{ "--delay": "0.7s" }}>
            {school.summary}
          </p>
          <div className="fade-up flex flex-wrap gap-3 mt-8" style={{ "--delay": "0.82s" }}>
            <Link to="/admission" className="btn btn-cream">
              See how admission works
            </Link>
            <a href={`tel:${school.phone.tel}`} className="group btn btn-outline">
              <Phone size={20} aria-hidden="true" className="ring-on-hover" />
              Call the school
            </a>
          </div>
        </div>
        <motion.div style={{ y: reduce || !wide ? 0 : drift }}>
          <BlazerPocket label={`${school.name} crest`} />
        </motion.div>
      </div>
      <Tartan />
    </section>
  );
}

export default Join;
