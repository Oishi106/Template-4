import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { User, Target, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { profile } from '../data/portfolio';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress >= 1) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const CARD_ICON_COLORS = [
  'bg-orange-500/15 text-orange-400',
  'bg-amber-500/15 text-amber-400',
  'bg-red-500/15 text-red-400',
];

const STAT_COLORS = [
  'hover:border-orange-500/30',
  'hover:border-amber-500/30',
  'hover:border-red-500/30',
  'hover:border-orange-400/30',
];

export default function About() {
  return (
    <section id="about" className="relative section-padding overflow-hidden">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-orange-500/20 via-red-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Get to know the developer behind the code"
          icon={<User size={28} />}
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: intro */}
          <div className="space-y-6">
            <Reveal>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-card p-8 hover:border-orange-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${CARD_ICON_COLORS[0]}`}
                  >
                    <User size={20} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold text-text-primary">Who I Am</h3>
                </div>
                <p className="text-text-secondary leading-relaxed">{profile.about}</p>
              </motion.div>
            </Reveal>

            <Reveal delay={0.15}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-card p-8 hover:border-amber-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${CARD_ICON_COLORS[1]}`}
                  >
                    <Target size={20} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold text-text-primary">Career Objective</h3>
                </div>
                <p className="text-text-secondary leading-relaxed">{profile.objective}</p>
              </motion.div>
            </Reveal>
          </div>

          {/* Right: qualities + stats */}
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-card p-8 hover:border-red-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${CARD_ICON_COLORS[2]}`}
                  >
                    <Sparkles size={20} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold text-text-primary">Personal Qualities</h3>
                </div>
                <ul className="space-y-3">
                  {profile.qualities.map((q, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ x: 4 }}
                      className="flex items-start gap-3 text-text-secondary"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-orange-400 to-red-500 shrink-0" />
                      <span className="leading-relaxed">{q}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {profile.stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`glass-card p-6 text-center group transition-colors ${STAT_COLORS[i % STAT_COLORS.length]}`}
                  >
                    <div className="font-display text-3xl md:text-4xl font-bold text-gradient mb-2">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-text-secondary text-sm">{stat.label}</div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}