import { useRef } from "react";
import PropTypes from "prop-types";
import { gsap, MOTION_OK, SplitText, useGSAP } from "../lib/gsap";

/** Section title whose letters rise into place when it scrolls into view. */
const SectionHeading = ({ children, className = "" }) => {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, { type: "chars", mask: "chars" });
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.025,
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      });
      return () => split.revert();
    });
  });

  return (
    <h2 ref={ref} className={`heading ${className}`}>
      {children}
    </h2>
  );
};

SectionHeading.propTypes = { children: PropTypes.node.isRequired, className: PropTypes.string };

export default SectionHeading;
