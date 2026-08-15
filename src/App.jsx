import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Loader from "./components/Loader";
import PageTransition from "./components/PageTransition";
import BackgroundGlow from "./components/BackgroundGlow";
import CodeBackground from "./components/CodeBackground";
import NoiseOverlay from "./components/NoiseOverlay";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import TechMarquee from "./components/TechMarquee";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionDivider from "./components/SectionDivider";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const appRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    const sections = gsap.utils.toArray("section");

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          },
        }
      );
    });

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <main ref={appRef} className="relative bg-[#080810] text-white">
      <Loader isLoading={isLoading} />
      <PageTransition active={isTransitioning} />
      <CodeBackground />
      <BackgroundGlow />
      <NoiseOverlay />
      <CursorGlow />
      <ScrollProgress />

      <Navbar setIsTransitioning={setIsTransitioning} />

      <Hero />
      <TechMarquee />
      <SectionDivider />

      <About />
      <SectionDivider />

      <Projects />
      <SectionDivider />

      <Contact />
      <Footer />
    </main>
  );
}
