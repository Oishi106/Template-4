import { motion } from 'framer-motion';
import { Briefcase, Search, Rocket, Mail } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';

const ICON_COLORS = [
  { bg: 'bg-orange-500/15', text: 'text-orange-400', border: 'hover:border-orange-500/30' },
  { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'hover:border-amber-500/30' },
  { bg: 'bg-red-500/15', text: 'text-red-400', border: 'hover:border-red-500/30' },
];

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding overflow-hidden">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-orange-500/20 via-red-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-5xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey so far"
          icon={<Briefcase size={28} />}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card p-12 md:p-16 text-center relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-orange-500/15 to-red-500/5 rounded-full blur-3xl" />

          <div className="relative">
            {/* Illustration */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              whileHover={{ scale: 1.1, rotate: 8 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-orange-500/25 to-red-500/10 mb-6"
            >
              <Search size={40} className="text-orange-400" />
            </motion.div>

            <h3 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Currently Seeking <span className="text-gradient">Internship</span> Opportunities
            </h3>

            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              I'm actively looking for software engineering internships where I can contribute to meaningful projects, learn from talented engineers, and grow as a developer. If you're hiring, I'd love to connect!
            </p>

            {/* Floating icons */}
            <div className="flex justify-center gap-6 mb-8">
              {[Rocket, Briefcase, Mail].map((Icon, i) => {
                const col = ICON_COLORS[i % ICON_COLORS.length];
                return (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    whileHover={{ scale: 1.15, rotate: -8 }}
                    className={`w-12 h-12 rounded-2xl glass flex items-center justify-center transition-colors ${col.bg} ${col.text} ${col.border}`}
                  >
                    <Icon size={20} />
                  </motion.div>
                );
              })}
            </div>

            <MagneticButton
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold flex items-center gap-2 neon-glow hover:neon-glow-strong transition-shadow mx-auto"
            >
              <Mail size={18} />
              Get In Touch
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}