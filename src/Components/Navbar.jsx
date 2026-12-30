import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "./Button";
import SocialLinks from "./SocialLinks";

const SECTIONS = [
  { id: "technologies", label: "Technologies" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "certificates", label: "Certificates" },
];

/** Tracks which section currently sits under the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream">
      <nav aria-label="Main" className="shell flex h-[74px] items-center justify-between gap-6">
        <a href="#home" className="whitespace-nowrap font-display text-[28px] uppercase leading-none">
          Umar Khan
        </a>

        <ul className="hidden gap-8 lg:flex">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="relative block py-2 font-medium hover:text-ink/70"
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0.5 h-[3px] bg-coral"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <Button href="#contact" className="!hidden lg:!inline-flex">
          Get in touch
        </Button>
        <Button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </Button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto border-b-2 border-ink bg-sun lg:hidden"
          >
            <div className="shell pb-6 pt-3">
              <ul>
                {[...SECTIONS, { id: "contact", label: "Get in touch" }].map(({ id, label }, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                    className="border-b-2 border-ink"
                  >
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="block py-3 font-display text-4xl uppercase leading-tight"
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4">
                <SocialLinks />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
