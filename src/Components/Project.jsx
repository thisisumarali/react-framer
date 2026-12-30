import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { SOCIALS } from "../constants";
import { reveal } from "../lib/motion";
import client from "../lib/sanity";

const QUERY = `*[_type=="project"]{
  title,
  description,
  _id,
  "image": image.asset->url,
  link,
  technologies,
}`;

const ProjectCard = ({ project }) => {
  const { title, description, image, link, technologies } = project;

  return (
    <motion.li
      {...reveal()}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-colors focus-within:border-accent hover:border-accent"
    >
      {image && (
        <div className="aspect-[11/5] overflow-hidden border-b border-line bg-paper">
          <img
            src={`${image}?w=1100&auto=format`}
            alt=""
            loading="lazy"
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-balance text-2xl font-semibold leading-tight tracking-tight">
          {title}
        </h3>
        {description && <p className="mt-3 leading-relaxed text-muted">{description}</p>}
        {technologies?.length > 0 && (
          <ul className="mb-6 mt-5 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <li key={tech} className="rounded-md bg-paper px-2.5 py-1 text-sm font-medium">
                {tech}
              </li>
            ))}
          </ul>
        )}
        {link && (
          // The ::after overlay makes the whole card clickable through one link.
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View project: ${title}`}
            className="mt-auto self-start font-semibold text-accent underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            View project
          </a>
        )}
      </div>
    </motion.li>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    image: PropTypes.string,
    link: PropTypes.string,
    technologies: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

export default function Project() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");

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

  return (
    <section id="projects" className="bg-paper py-20 lg:py-28">
      <div className="shell">
        <h2 className="heading">Projects</h2>

        <div className="mt-10 lg:mt-14" aria-busy={status === "loading"}>
          {status === "loading" && (
            <div role="status" className="grid gap-6 md:grid-cols-2 lg:gap-8">
              <span className="sr-only">Loading projects</span>
              {[0, 1, 2, 3].map((n) => (
                <div key={n} className="h-96 rounded-xl bg-line/60 motion-safe:animate-pulse" />
              ))}
            </div>
          )}

          {status === "error" && (
            <div role="alert" className="rounded-xl border border-line bg-white p-6 sm:p-10">
              <p className="text-2xl font-semibold tracking-tight">Projects didn&apos;t load.</p>
              <p className="mt-2 text-muted">
                Check your connection and try again, or browse the code on GitHub.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={load} className="btn btn-primary">
                  Try again
                </button>
                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open GitHub
                </a>
              </div>
            </div>
          )}

          {status === "ready" && (
            <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
