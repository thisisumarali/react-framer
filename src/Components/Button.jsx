import { motion, useMotionValue, useSpring } from "framer-motion";
import PropTypes from "prop-types";

const VARIANTS = {
  dark: "border-ink bg-ink text-white hover:bg-coral hover:text-ink",
  outline: "border-ink bg-transparent text-ink hover:bg-sun",
  sun: "border-sun bg-sun text-ink hover:border-cream hover:bg-cream",
};

const SPRING = { stiffness: 220, damping: 14, mass: 0.4 };

/** Link or button that leans towards the cursor (Framer Motion springs). */
const Button = ({ href, onClick, variant = "dark", className = "", children, ...rest }) => {
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.x - box.width / 2) * 0.22);
    y.set((e.clientY - box.y - box.height / 2) * 0.3);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Tag = href ? motion.a : motion.button;
  const external = href?.startsWith("http");

  return (
    <Tag
      {...(href ? { href } : { type: "button", onClick })}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
      style={{ x, y }}
      whileTap={{ scale: 0.95 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`inline-flex min-h-[50px] items-center justify-center border-2 px-6 font-bold leading-none transition-colors duration-200 ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
};

Button.propTypes = {
  href: PropTypes.string,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(["dark", "outline", "sun"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Button;
