import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navSections } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';

const labels: Record<string, string> = {
  home: 'Home',
  about: 'About',
  skills: 'Skills',
  projects: 'Projects',
  education: 'Education',
  experience: 'Experience',
  certifications: 'Certifications',
  achievements: 'Achievements',
  contact: 'Contact',
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(navSections);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-strong py-2' : 'py-4 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('home')}
            className="font-display text-2xl font-bold text-text-primary hover:text-accent-primary transition-colors"
            data-cursor-hover
          >
            <span className="text-gradient">AR</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navSections.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`nav-underline px-4 py-2 text-sm font-medium transition-colors ${
                  active === id ? 'active text-accent-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
                data-cursor-hover
              >
                {labels[id]}
              </button>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold neon-glow hover:neon-glow-strong transition-shadow"
            data-cursor-hover
          >
            Let's Talk
          </motion.button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-text-primary p-2"
            data-cursor-hover
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 lg:hidden glass-strong border-t border-border-subtle"
          >
            <div className="flex flex-col p-4 gap-1">
              {navSections.map((id, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(id)}
                  className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active === id ? 'bg-accent-primary/10 text-accent-primary' : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                  }`}
                >
                  {labels[id]}
                </motion.button>
              ))}

              {/* Mobile CTA */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navSections.length * 0.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('contact')}
                className="mt-2 text-center px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-orange-500 to-red-500 text-white"
              >
                Let's Talk
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}