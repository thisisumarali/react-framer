import { CONTACT } from "../constants";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

const Contact = () => (
  <section id="contact" className="border-t-2 border-ink bg-coral py-20 lg:py-28">
    <div className="shell">
      <SectionHeading className="!text-[clamp(3.5rem,13vw,12.5rem)]">Get in touch</SectionHeading>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-8 lg:mt-14">
        <a
          href={`mailto:${CONTACT.email}`}
          className="text-[clamp(1.3rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight underline decoration-2 underline-offset-[0.2em] hover:decoration-4"
        >
          {CONTACT.email}
        </a>
        <div>
          <a href={`tel:${CONTACT.phoneNo}`} className="inline-block py-1 font-medium hover:underline">
            {CONTACT.phoneNo}
          </a>
          <p className="font-medium">{CONTACT.address}</p>
          <SocialLinks />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
