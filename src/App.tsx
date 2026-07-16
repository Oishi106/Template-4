import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import AuroraBackground from './components/AuroraBackground';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import WaveDivider from './components/WaveDivider';

function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <CustomCursor />
      <ScrollProgress />
      <AuroraBackground />

      {!loading && (
        <>
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <WaveDivider fill="#161F2C" />
            <About />
            <WaveDivider fill="#0F1722" flip />
            <Skills />
            <WaveDivider fill="#161F2C" />
            <Projects />
            <WaveDivider fill="#0F1722" flip />
            <Education />
            <WaveDivider fill="#161F2C" />
            <Experience />
            <WaveDivider fill="#0F1722" flip />
            <Certifications />
            <WaveDivider fill="#161F2C" />
            <Achievements />
            <WaveDivider fill="#0F1722" flip />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </>
      )}
    </>
  );
}

export default App;
