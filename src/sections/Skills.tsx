import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { skillCategories } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="relative section-padding overflow-hidden">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-orange-500/20 via-red-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with every day"
          icon={<Code2 size={28} />}
        />

        <div className="space-y-12">
          {skillCategories.map((cat, catIdx) => (
            <Reveal key={cat.title} delay={catIdx * 0.1}>
              <div>
                <h3 className="font-display text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
                  <span className="w-1 h-6 rounded-full bg-gradient-to-b from-orange-400 to-red-500" />
                  {cat.title}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {cat.skills.map((skill, i) => {
                    const Icon = skill.icon;
                    const progress = Math.max(0, Math.min(skill.level, 100));
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.5 }}
                        whileHover={{ y: -8, scale: 1.03 }}
                        className="glass-card p-5 group relative overflow-hidden hover:border-orange-500/30 transition-colors"
                        data-cursor-hover
                      >
                        {/* Glow on hover */}
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{
                            background: `radial-gradient(circle at 50% 50%, ${skill.color}15 0%, transparent 70%)`,
                          }}
                        />

                        <div className="relative flex flex-col items-center gap-3">
                          <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                            whileHover={{ scale: 1.2, rotate: 8 }}
                            className="text-4xl"
                            style={{ color: skill.color }}
                          >
                            <Icon />
                          </motion.div>
                          <span className="text-text-primary font-medium text-sm">{skill.name}</span>

                          {/* Progress bar */}
                          <div className="w-full h-1.5 rounded-full overflow-hidden bg-[#1f2937]">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 + i * 0.05, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full rounded-full origin-left"
                              style={{
                                width: `${progress}%`,
                                background: `linear-gradient(90deg, ${skill.color}, #ff6b4a)`,
                              }}
                            />
                          </div>
                          <span className="text-text-secondary text-xs font-mono">{progress}%</span>
                        </div>

                        {/* Animated border on hover */}
                        <div className="absolute inset-0 rounded-3xl border border-orange-500/0 group-hover:border-orange-500/30 transition-colors duration-300 pointer-events-none" />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>                            
  );                     
}