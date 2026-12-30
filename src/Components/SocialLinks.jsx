import { SOCIALS } from "../constants";

const LINKS = [
  ["LinkedIn", SOCIALS.linkedin],
  ["GitHub", SOCIALS.github],
  ["Instagram", SOCIALS.instagram],
  ["Resume", SOCIALS.resume],
];

const SocialLinks = () => (
  <ul className="flex flex-wrap gap-x-6 gap-y-1">
    {LINKS.map(([label, href]) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block py-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          {label}
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
