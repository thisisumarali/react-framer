import { useEffect, useState } from "react";
import SocialLinks from "./SocialLinks";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "certificates", label: "Certificates" },
  { id: "achievements", label: "Achievements" },
  { id: "technologies", label: "Technologies" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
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
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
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
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between">
        <a href="#home" className="font-display text-xl font-extrabold tracking-tight">
          Umar Khan
        </a>

        <ul className="hidden h-full lg:flex">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`flex h-full items-center border-b-2 px-3.5 pt-0.5 text-[15px] font-medium transition-colors ${
                  active === id
                    ? "border-accent text-accent"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <SocialLinks />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-3 min-h-11 px-3 font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white px-5 pb-6 shadow-xl shadow-ink/10 sm:px-8 lg:hidden"
        >
          <ul className="mb-4">
            {SECTIONS.map(({ id, label }) => (
              <li key={id} className="border-b border-line">
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-lg font-semibold"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </div>
      )}
    </header>
  );
}

export default Navbar;
