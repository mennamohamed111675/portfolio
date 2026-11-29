import { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Background from "./components/Background";
import ScrollProgress from "./components/ScrollProgress";
import FloatingCTA from "./components/FloatingCTA";

function App() {
  const [booting, setBooting] = useState(true);
  const finishIntro = useCallback(() => setBooting(false), []);

  return (
    <div className="relative min-h-screen bg-ink text-white">
      {booting && <Intro onDone={finishIntro} />}
      <Background />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero ready={!booting} />
        <Services />
        <Experience />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
      {!booting && <FloatingCTA />}
    </div>
  );
}

export default App;
