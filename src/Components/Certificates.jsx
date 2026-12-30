import { useRef } from "react";
import certificateImg from "../assets/certificates.jpg";
import certificateImg2 from "../assets/ucertficate.jpg";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap";
import SectionHeading from "./SectionHeading";

const CERTIFICATES = [
  {
    title: "JavaScript Algorithms and Data Structures (Beta)",
    issuer: "freeCodeCamp",
    date: "November 8, 2024",
    length: "300 hours",
    image: certificateImg,
    width: 816,
    height: 547,
    verify:
      "https://freecodecamp.org/certification/thisisumarali/javascript-algorithms-and-data-structures-v8",
  },
  {
    title: "The Ultimate React Course 2025: React, Next.js, Redux & More",
    issuer: "Udemy",
    date: "November 24, 2025",
    length: "84 hours",
    image: certificateImg2,
    width: 1600,
    height: 1190,
    verify: "https://ude.my/UC-6199d9dd-5394-4b6c-9fba-350939bced4a",
  },
];

const Certificates = () => {
  const grid = useRef(null);

  // Cards tip up into place, like papers being set on a desk.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("article", {
          y: 110,
          rotationX: -28,
          transformPerspective: 1000,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.15,
          scrollTrigger: { trigger: grid.current, start: "top 82%" },
        });
      });
    },
    { scope: grid },
  );

  return (
    <section id="certificates" className="shell py-20 lg:py-28">
      <SectionHeading>Certificates</SectionHeading>

      <div ref={grid} className="mt-12 grid gap-10 md:grid-cols-2 md:gap-7">
        {CERTIFICATES.map((cert) => (
          <article key={cert.title}>
            <a
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-2 border-ink bg-white p-4 transition-colors hover:bg-sun sm:p-5"
            >
              <img
                src={cert.image}
                alt={`${cert.issuer} certificate for ${cert.title}, awarded to Umar Khan`}
                width={cert.width}
                height={cert.height}
                loading="lazy"
                className="aspect-[1.4] w-full object-contain"
              />
            </a>
            <h3 className="mt-5 text-pretty text-xl font-bold leading-snug">{cert.title}</h3>
            <p className="mt-1">
              {cert.issuer}, {cert.date}, {cert.length}
            </p>
            <a
              href={cert.verify}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block py-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              Verify certificate
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
