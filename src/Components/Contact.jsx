import { motion } from "framer-motion";
import { CONTACT } from "../constants";
import { reveal } from "../lib/motion";
import SocialLinks from "./SocialLinks";

const Contact = () => (
  <section id="contact" className="shell pb-8 pt-20 lg:pt-28">
    <motion.div
      {...reveal()}
      className="rounded-2xl bg-accent px-6 py-12 text-white sm:px-10 lg:px-16 lg:py-20"
    >
      <h2 className="heading">Get In Touch</h2>
      <div className="mt-10 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
        <a
          href={`mailto:${CONTACT.email}`}
          className="break-all text-xl font-semibold tracking-tight underline decoration-white/50 underline-offset-8 transition-colors hover:decoration-white sm:text-3xl"
        >
          {CONTACT.email}
        </a>
        <div className="text-lg leading-relaxed lg:text-right">
          <a href={`tel:${CONTACT.phoneNo}`} className="inline-block py-1 underline-offset-4 hover:underline">
            {CONTACT.phoneNo}
          </a>
          <p>{CONTACT.address}</p>
        </div>
      </div>
    </motion.div>

    <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
      <p>
        <span className="font-semibold">Umar Khan</span>
        <span className="block text-muted">Full Stack Developer</span>
      </p>
      <SocialLinks />
    </footer>
  </section>
);

export default Contact;
