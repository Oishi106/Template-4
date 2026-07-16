import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { profile } from '../data/portfolio';

const SOCIAL_COLORS = [
  'hover:text-orange-400 hover:border-orange-500/40',
  'hover:text-amber-400 hover:border-amber-500/40',
  'hover:text-red-400 hover:border-red-500/40',
  'hover:text-orange-300 hover:border-orange-400/40',
];

export default function Footer() {
  const socials = [
    { icon: FaGithub, url: profile.github },
    { icon: FaLinkedin, url: profile.linkedin },
    { icon: FaFacebook, url: profile.facebook },
    { icon: Mail, url: `mailto:${profile.email}` },
  ];

  return (
    <footer className="relative section-padding pt-16 pb-8 border-t border-border-subtle overflow-hidden">
      {/* subtle color glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-gradient-to-t from-orange-500/10 via-red-500/5 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-3xl font-bold text-gradient"
            data-cursor-hover
          >
            AR
          </button>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, url }, i) => (
              <motion.a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className={`w-11 h-11 rounded-full glass flex items-center justify-center text-text-secondary transition-colors ${SOCIAL_COLORS[i % SOCIAL_COLORS.length]}`}
                data-cursor-hover
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
              <button
                key={link}
                onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                className="text-text-secondary hover:text-accent-primary transition-colors"
                data-cursor-hover
              >
                {link}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-border-subtle my-4" />

          {/* Copyright */}
          <p className="text-text-tertiary text-sm flex items-center gap-2">
            © {new Date().getFullYear()} Blueprint. Crafted with
            <Heart size={14} className="text-accent-primary fill-accent-primary" />
            and a lot of coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}