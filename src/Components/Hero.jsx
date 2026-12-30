import { useRef } from "react";
import profilePic from "../assets/profile-cutout.webp";
import { CONTACT, HERO_CONTENT, SOCIALS } from "../constants";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap";
import Button from "./Button";

const HEADLINE = ["Web applications.", "Mobile applications.", "Responsive websites."];

const Hero = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-block]", { scaleY: 0, transformOrigin: "50% 100%", duration: 1.1 })
          .from("[data-band]", { scaleX: 0, transformOrigin: "100% 50%", duration: 1 }, 0.15)
          .from("[data-circle]", { scale: 0, duration: 1.1 }, 0.3)
          .from("[data-bar]", { scaleY: 0, transformOrigin: "50% 0%", duration: 0.8 }, 0.4)
          .from("[data-portrait]", { yPercent: 100, duration: 1.3 }, 0.35)
          .from("[data-line]", { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.3)
          .from("[data-fade]", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.85);

        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-circle]", { xPercent: 50, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-bar]", { yPercent: 180, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="relative overflow-hidden border-b-2 border-ink">
      <div className="shell grid lg:min-h-[min(calc(100dvh-76px),800px)] lg:grid-cols-[1.12fr_1fr] lg:gap-12">
        <div className="self-center py-10 lg:py-14">
          <h1 className="whitespace-nowrap font-display text-[10.2vw] uppercase leading-[1.02] lg:text-[clamp(2.5rem,5vw,4.75rem)]">
            <span className="sr-only">Umar Khan, Full Stack Developer. </span>
            {HEADLINE.map((line, i) => (
              <span key={line} className="block overflow-hidden pt-[0.04em]">
                <span data-line className={`block ${i === 2 ? "text-coral" : ""}`}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p data-fade className="mt-6 max-w-[54ch]">
            {HERO_CONTENT}
          </p>
          <div data-fade className="mt-7 flex flex-wrap gap-3">
            <Button href="#projects">View projects</Button>
            <Button href={SOCIALS.resume} variant="outline">
              Resume
            </Button>
          </div>
        </div>

        <div className="relative aspect-[0.86] lg:aspect-auto lg:min-h-[520px]">
          <div data-band className="absolute bottom-0 right-[-50vw] h-[42%] w-[calc(50vw+12%)] bg-sun" />
          <div data-circle className="absolute -bottom-[8%] -left-[14%] aspect-square w-[46%] rounded-full bg-sun" />
          <div data-block className="absolute bottom-0 left-[10%] right-[12%] top-[9%] bg-coral" />
          <div data-bar className="absolute right-0 top-[9%] h-[24%] w-[7%] bg-ink" />
          <div className="absolute inset-y-0 left-[10%] right-[12%] flex items-end overflow-hidden">
            <img
              data-portrait
              src={profilePic}
              alt="Umar Khan smiling, wearing glasses and a grey t-shirt"
              width={960}
              height={960}
              className="-ml-[15.5%] h-auto w-[148%] max-w-none flex-none"
            />
          </div>
          <p
            data-fade
            className="absolute bottom-5 left-0 bg-ink px-5 py-4 font-semibold leading-snug text-white lg:-left-[4%] lg:bottom-16 lg:px-6"
          >
            <span className="block font-display text-[32px] font-normal uppercase leading-tight">
              Umar Khan
            </span>
            Full Stack Developer
            <br />
            {CONTACT.address}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
