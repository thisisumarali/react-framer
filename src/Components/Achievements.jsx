import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap";
import SectionHeading from "./SectionHeading";

const VIDEO_URL = "https://www.youtube.com/embed/JOnYw_B3snM?autoplay=1";

const Achievements = () => {
  const [playing, setPlaying] = useState(false);
  const frame = useRef(null);

  // The video frame grows to full width as it scrolls into view.
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(frame.current, {
        scale: 0.62,
        ease: "none",
        scrollTrigger: { trigger: frame.current, start: "top bottom", end: "center 55%", scrub: 0.6 },
      });
    });
  });

  return (
    <section id="achievements" className="bg-ink py-20 text-cream lg:py-28">
      <div className="shell">
        <SectionHeading>Achievements</SectionHeading>

        <div
          ref={frame}
          className="relative mt-12 aspect-[4/3] w-full overflow-hidden bg-coral text-ink sm:aspect-video"
        >
          {playing ? (
            <iframe
              className="size-full bg-black"
              src={VIDEO_URL}
              title="Umar Khan's achievement video on YouTube"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <motion.button
              type="button"
              onClick={() => setPlaying(true)}
              initial="rest"
              whileHover="hover"
              whileFocus="hover"
              whileTap="tap"
              className="grid size-full place-items-center focus-visible:-outline-offset-8"
            >
              <motion.span
                aria-hidden="true"
                variants={{ rest: { scale: 1 }, hover: { scale: 1.18 } }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-[34%] -right-[10%] aspect-square w-[44%] rounded-full bg-sun"
              />
              <span className="relative grid justify-items-center gap-4 text-xl font-bold">
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 104 104"
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.12 }, tap: { scale: 0.94 } }}
                  className="w-24"
                >
                  <circle cx="52" cy="52" r="52" fill="#16130F" />
                  <path d="M42 33v38l31-19z" fill="#FBF1DE" />
                </motion.svg>
                Watch the video
              </span>
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
