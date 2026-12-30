import { motion } from "framer-motion";
import certificateImg from "../assets/certificates.jpg";
import certificateImg2 from "../assets/ucertficate.jpg";
import { reveal } from "../lib/motion";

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

const Certificates = () => (
  <section id="certificates" className="bg-paper py-20 lg:py-28">
    <div className="shell">
      <h2 className="heading">Certificates</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
        {CERTIFICATES.map((cert, i) => (
          <motion.article
            key={cert.title}
            {...reveal(i * 0.08)}
            className="flex flex-col overflow-hidden rounded-xl border border-line bg-white"
          >
            <a
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-line"
            >
              <img
                src={cert.image}
                alt={`${cert.issuer} certificate for ${cert.title}, awarded to Umar Khan`}
                width={cert.width}
                height={cert.height}
                loading="lazy"
                className="aspect-[4/3] w-full object-contain p-5 sm:p-6"
              />
            </a>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-pretty text-xl font-semibold leading-snug tracking-tight">
                {cert.title}
              </h3>
              <p className="mb-5 mt-2 text-muted">
                {cert.issuer}, {cert.date}, {cert.length}
              </p>
              <a
                href={cert.verify}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto self-start py-1 font-semibold text-accent underline-offset-4 hover:underline"
              >
                Verify certificate
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Certificates;
