import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { SOCIALS } from "../constants";
import { gsap, MOTION_OK_DESKTOP, ScrollTrigger, useGSAP } from "../lib/gsap";
import client from "../lib/sanity";
import Button from "./Button";
import SectionHeading from "./SectionHeading";

const QUERY = `*[_type=="project"]{
  title,
  description,
  _id,
  "image": image.asset->url,
  link,
  technologies,
}`;

// Projects shown as large cards, in this order, matched by part of their link.
const FEATURED = ["atmoclaw.com", "webbreif.vercel.app", "TwfS09AM7Js", "fotofolio-album"];

const CARD_STYLES = [
  { card: "bg-coral", button: "dark" },
  { card: "bg-sun", button: "dark" },
  { card: "bg-white", button: "dark" },
  { card: "bg-ink text-white", button: "sun" },
];

/** Puts the featured projects first; fills any gap with the remaining ones. */
function splitFeatured(projects) {
  const picked = FEATURED.map((key) => projects.find((p) => p.link?.includes(key))).filter(Boolean);
  const others = projects.filter((p) => !picked.includes(p));
  const missing = FEATURED.length - picked.length;
  return {
    featured: [...picked, ...others.slice(0, missing)],
    rest: others.slice(missing),
  };
}

const imageUrl = (url, width) => `${url}?w=${width}&auto=format`;
const techList = (technologies) => technologies?.map((t) => t.trim()).join(", ");

const projectShape = PropTypes.shape({
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.string,
  link: PropTypes.string,
  technologies: PropTypes.arrayOf(PropTypes.string),
});

const FeaturedCard = ({ project, index }) => {
  const { title, description, image, link, technologies } = project;
  const style = CARD_STYLES[index % CARD_STYLES.length];

  return (
    <article
      data-card
      className={`${style.card} mb-5 grid origin-top border-2 border-ink lg:sticky lg:top-24 lg:mb-9 lg:min-h-[min(66vh,540px)] lg:grid-cols-[0.8fr_1.2fr]`}
    >
      <div className="flex flex-col items-start gap-4 p-6 lg:p-9">
        <h3 className="font-display text-[clamp(2rem,3.7vw,3.5rem)] uppercase leading-[1.06]">
          {title}
        </h3>
        {description && <p className="leading-normal">{description}</p>}
        {technologies?.length > 0 && <p className="font-bold leading-normal">{techList(technologies)}</p>}
        {link && (
          <Button
            href={link}
            variant={style.button}
            aria-label={`View project: ${title}`}
            className="mt-auto"
          >
            View project
          </Button>
        )}
      </div>
      {image && (
        <div className="order-first grid place-items-center overflow-hidden border-b-2 border-ink p-4 lg:order-none lg:border-b-0 lg:border-l-2 lg:p-7">
          <img
            src={imageUrl(image, 1200)}
            alt=""
            loading="lazy"
            className="max-h-[480px] border-2 border-ink"
          />
        </div>
      )}
    </article>
  );
};
FeaturedCard.propTypes = { project: projectShape.isRequired, index: PropTypes.number.isRequired };

const SmallCard = ({ project, index }) => {
  const { title, image, link, technologies } = project;

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: (index % 4) * 0.07, ease: [0.16, 1, 0.3, 1] } }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="group flex flex-col border-2 border-ink bg-white transition-colors hover:bg-sun"
    >
      <div className="aspect-[1.9] overflow-hidden border-b-2 border-ink">
        {image && (
          <img
            src={imageUrl(image, 640)}
            alt=""
            loading="lazy"
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <h3 className="px-3 pt-3 text-base font-bold leading-tight sm:px-4 sm:text-lg sm:leading-tight">
        {title}
      </h3>
      <p className="px-3 pb-4 pt-1 text-[15px] leading-snug sm:px-4">{techList(technologies)}</p>
    </motion.a>
  );
};
SmallCard.propTypes = { project: projectShape.isRequired, index: PropTypes.number.isRequired };

export default function Project() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");
  const stack = useRef(null);

  const load = useCallback(() => {
    setStatus("loading");
    client
      .fetch(QUERY)
      .then((data) => {
        setProjects(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  useEffect(load, [load]);

  // Each card shrinks back as the next one slides over it.
  useGSAP(
    () => {
      if (status === "loading") return;
      gsap.matchMedia().add(MOTION_OK_DESKTOP, () => {
        const cards = gsap.utils.toArray("[data-card]", stack.current);
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card, {
            scale: 0.9 + 0.025 * i,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top 96px",
              scrub: true,
            },
          });
        });
      });
      // The page height just changed, so triggers further down must be re-measured.
      ScrollTrigger.refresh();
    },
    { dependencies: [status], revertOnUpdate: true },
  );

  const { featured, rest } = splitFeatured(projects);

  return (
    <section id="projects" className="shell py-20 lg:py-28" aria-busy={status === "loading"}>
      <SectionHeading className="mb-10">Projects</SectionHeading>

      {status === "loading" && (
        <div role="status" className="border-2 border-ink bg-sun motion-safe:animate-pulse">
          <span className="sr-only">Loading projects</span>
          <div className="h-[540px]" />
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="border-2 border-ink bg-sun p-6 lg:p-10">
          <p className="font-display text-4xl uppercase leading-tight">Projects didn&apos;t load</p>
          <p className="mt-2">Check your connection and try again, or browse the code on GitHub.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={load}>Try again</Button>
            <Button href={SOCIALS.github} variant="outline">
              Open GitHub
            </Button>
          </div>
        </div>
      )}

      {status === "ready" && (
        <>
          <div ref={stack}>
            {featured.map((project, i) => (
              <FeaturedCard key={project._id} project={project} index={i} />
            ))}
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-20 lg:grid-cols-4">
            {rest.map((project, i) => (
              <SmallCard key={project._id} project={project} index={i} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
