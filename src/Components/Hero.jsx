import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profilePic from "../assets/profile-cutout.webp";
import { CONTACT, HERO_CONTENT } from "../constants";
import { reveal } from "../lib/motion";

const SPECIALTIES = ["Web applications.", "Mobile applications.", "Responsive websites."];

const Hero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="shell grid items-center gap-12 py-12 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-16"
    >
      <motion.div {...reveal()}>
        <h1
          style={{ fontStretch: "118%" }}
          className="font-display text-[clamp(3.5rem,17vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.035em] lg:text-[clamp(5rem,8.2vw,7.75rem)]"
        >
          Umar
          <br />
          Khan
        </h1>
        <p className="mt-6 text-xl font-semibold sm:text-2xl">Full Stack Developer</p>
        <p className="mt-1 text-xl text-muted sm:text-2xl">
          An expert in creating{" "}
          <br className="sm:hidden" />
          <span className="sr-only">
            web applications, mobile applications and responsive websites.
          </span>
          <span aria-hidden="true" className="font-semibold text-accent">
            {reducedMotion ? (
              SPECIALTIES[0]
            ) : (
              <TypeAnimation
                sequence={SPECIALTIES.flatMap((text) => [text, 1400])}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            )}
          </span>
        </p>

        <p className="mt-6 max-w-[58ch] leading-relaxed text-muted">{HERO_CONTENT}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            View projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in touch
          </a>
        </div>
      </motion.div>

      <motion.figure {...reveal(0.12)} className="mx-auto w-full max-w-md lg:max-w-none">
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[9%] rounded-2xl bg-accent" />
          <img
            src={profilePic}
            alt="Umar Khan smiling, wearing glasses and a grey t-shirt"
            width={960}
            height={960}
            className="relative block w-full rounded-b-2xl"
          />
        </div>
        <figcaption className="mt-4 text-muted">{CONTACT.address}</figcaption>
      </motion.figure>
    </section>
  );
};

export default Hero;
