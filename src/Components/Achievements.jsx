import { motion } from "framer-motion";
import { reveal } from "../lib/motion";

const Achievements = () => (
  <section id="achievements" className="bg-ink py-20 text-white lg:py-28">
    <div className="shell">
      <h2 className="heading">Achievements</h2>

      <motion.div
        {...reveal()}
        className="mt-10 aspect-video overflow-hidden rounded-xl border border-white/15 bg-black lg:mt-14"
      >
        <iframe
          className="size-full"
          src="https://www.youtube.com/embed/JOnYw_B3snM?si=uGr-0l56EBm_9gHY"
          title="Umar Khan's achievement video on YouTube"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </motion.div>
    </div>
  </section>
);

export default Achievements;
