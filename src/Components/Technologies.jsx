import { motion } from "framer-motion";
import { AiOutlineConsoleSql } from "react-icons/ai";
import { FaNodeJs } from "react-icons/fa";
import { RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiMongodb, SiTypescript } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import { reveal } from "../lib/motion";

const TECHNOLOGIES = [
  { name: "React", Icon: RiReactjsFill },
  { name: "Next.js", Icon: TbBrandNextjs },
  { name: "Node.js", Icon: FaNodeJs },
  { name: "Express", Icon: SiExpress },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "SQL", Icon: AiOutlineConsoleSql },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind CSS", Icon: RiTailwindCssFill },
];

const Technologies = () => (
  <section id="technologies" className="shell py-20 lg:py-28">
    <h2 className="heading">Technologies</h2>

    {/* 1px gaps over a line-coloured background draw the grid rules */}
    <motion.ul
      {...reveal()}
      className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4 lg:mt-14"
    >
      {TECHNOLOGIES.map(({ name, Icon }) => (
        <li
          key={name}
          className="flex flex-col gap-8 bg-white p-5 transition-colors duration-200 hover:bg-accent hover:text-white sm:p-7 lg:gap-14"
        >
          <Icon aria-hidden="true" className="text-4xl lg:text-5xl" />
          <span className="text-lg font-semibold tracking-tight">{name}</span>
        </li>
      ))}
    </motion.ul>
  </section>
);

export default Technologies;
