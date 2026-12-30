import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { PiReadCvLogoFill } from "react-icons/pi";
import { SOCIALS } from "../constants";

const LINKS = [
  { label: "LinkedIn", href: SOCIALS.linkedin, Icon: FaLinkedinIn },
  { label: "GitHub", href: SOCIALS.github, Icon: FaGithub },
  { label: "Resume", href: SOCIALS.resume, Icon: PiReadCvLogoFill },
  { label: "Instagram", href: SOCIALS.instagram, Icon: FaInstagram },
];

const SocialLinks = () => (
  <ul className="flex items-center gap-1">
    {LINKS.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="grid size-11 place-items-center rounded-lg text-xl text-ink transition-colors hover:bg-paper hover:text-accent"
        >
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
