import { motion } from 'framer-motion';
import { Trophy, Code, Puzzle, Award, type LucideIcon } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { achievements } from '../data/portfolio';

const iconMap: Record<string, LucideIcon> = {
  trophy: Trophy,
  code: Code,
  puzzle: Puzzle,
  award: Award,
};

const CARD_COLORS = [
  { icon: 'from-orange-500/25 to-red-500/5', text: 'text-orange-400', glow: 'bg-orange-500/15', border: 'hover:border-orange-500/30' },
  { icon: 'from-amber-500/25 to-orange-600/5', text: 'text-amber-400', glow: 'bg-amber-500/15', border: 'hover:border-amber-500/30' },
  { icon: 'from-red-500/25 to-orange-500/5', text: 'text-red-400', glow: 'bg-red-500/15', border: 'hover:border-red-500/30' },
  { icon: 'from-orange-600/25 to-amber-500/5', text: 'text-orange-300', glow: 'bg-orange-400/15', border: 'hover:border-orange-400/30' },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative section-padding overflow-hidden">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-red-500/20 via-orange-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          title="Achievements"
          subtitle="Milestones I'm proud of"
          icon={<Trophy size={28} />}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach, i) => {
            const Icon = iconMap[ach.icon] ?? Award;
            const col = CARD_COLORS[i % CARD_COLORS.length];
            return (
              <Reveal key={ach.id} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className={`glass-card p-6 group relative overflow-hidden h-full transition-colors ${col.border}`}
                  data-cursor-hover
                >
                  {/* Glow */}
                  <div
                    className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity ${col.glow}`}
                  />

                  <div className="relative flex flex-col items-center text-center">
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                      whileHover={{ scale: 1.15, rotate: 10 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${col.icon} flex items-center justify-center mb-4 transition-transform`}
                    >
                      <Icon size={30} className={col.text} />
                    </motion.div>

                    <div className="text-2xl font-display font-bold text-gradient mb-2">{ach.metric}</div>
                    <h3 className="font-display text-lg font-bold text-text-primary mb-2">{ach.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{ach.description}</p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}