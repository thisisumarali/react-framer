import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "../lib/gsap";

const TECHNOLOGIES = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "SQL",
  "TypeScript",
  "Tailwind CSS",
];
const COLORS = ["text-sun", "text-coral", "text-cream"];
const COPIES = 4;

/** Endless ticker that speeds up while the visitor scrolls. */
const Technologies = () => {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const loop = gsap.fromTo(
        track.current,
        { xPercent: -100 / COPIES },
        { xPercent: 0, duration: 22, ease: "none", repeat: -1 },
      );
      ScrollTrigger.create({
        trigger: root.current,
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const boost = 1 + Math.min(5, Math.abs(self.getVelocity()) / 350);
          gsap
            .timeline({ overwrite: true })
            .to(loop, { timeScale: boost, duration: 0.2, overwrite: true })
            .to(loop, { timeScale: 1, duration: 1.2 });
        },
      });
    });
  });

  return (
    <section id="technologies" ref={root} className="overflow-hidden bg-ink py-7">
      <h2 className="sr-only">Technologies</h2>
      <div ref={track} className="flex w-max">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex flex-none">
            {TECHNOLOGIES.map((name, i) => (
              <li
                key={name}
                className={`${COLORS[i % COLORS.length]} whitespace-nowrap pr-[0.7em] font-display text-[clamp(2.5rem,6vw,5.5rem)] uppercase leading-[1.15]`}
              >
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
