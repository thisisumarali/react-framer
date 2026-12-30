import { MotionConfig } from "framer-motion";
import Achievements from "./Components/Achievements.jsx";
import Certificates from "./Components/Certificates.jsx";
import Contact from "./Components/Contact.jsx";
import Hero from "./Components/Hero.jsx";
import Navbar from "./Components/Navbar.jsx";
import Project from "./Components/Project.jsx";
import Technologies from "./Components/Technologies.jsx";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <Certificates />
        <Achievements />
        <Technologies />
        <Project />
        <Contact />
      </main>
    </MotionConfig>
  );
}

export default App;
