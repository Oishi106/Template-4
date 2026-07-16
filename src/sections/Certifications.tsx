import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { certifications } from '../data/portfolio';

const CARD_COLORS = [
  {
    icon: 'from-orange-500/30 to-red-500/10',
    iconText: 'text-orange-400',
    accentText: 'text-orange-400',
    glow: 'from-orange-500/15',
    border: 'group-hover:border-orange-500/30',
  },
  {
    icon: 'from-amber-500/30 to-orange-600/10',
    iconText: 'text-amber-400',
    accentText: 'text-amber-400',
    glow: 'from-amber-500/15',
    border: 'group-hover:border-amber-500/30',
  },
  {
    icon: 'from-red-500/30 to-orange-500/10',
    iconText: 'text-red-400',
    accentText: 'text-red-400',
    glow: 'from-red-500/15',
    border: 'group-hover:border-red-500/30',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative section-padding overflow-hidden">
      {/* decorative color glow — matches hero's warm tone */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-orange-500/20 via-red-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          title="Certifications"
          subtitle="Continuous learning, verified"
          icon={<BadgeCheck size={28} />}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => {
            const col = CARD_COLORS[i % CARD_COLORS.length];
            return (
              <Reveal key={cert.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ rotateY: 5, rotateX: -5, scale: 1.03 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className={`glass-card p-6 group relative overflow-hidden border border-transparent transition-colors duration-300 ${col.border}`}
                  data-cursor-hover
                >
                  {/* Background image */}
                  {cert.image && (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-80 group-hover:scale-130 transition-all duration-700 ease-out"
                        style={{ backgroundImage: `url(${cert.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/80 to-bg-primary/40" />
                    </>
                  )}

                  {/* Colorful glow */}
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${col.glow} to-transparent`}
                  />

                  <div className="relative">
                    {/* Certificate icon */}
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${col.icon} backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Award size={28} className={col.iconText} />
                    </div>

                    <h3 className="font-display text-lg font-bold text-text-primary mb-2 leading-tight">
                      {cert.title}
                    </h3>
                    <p className={`text-sm font-medium mb-3 ${col.accentText}`}>{cert.issuer}</p>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-secondary font-mono">{cert.date}</span>
                      <span className="text-text-tertiary font-mono">ID: {cert.credentialId}</span>
                    </div>
                  </div>

                  {/* Border animation */}
                  <div
                    className={`absolute inset-0 rounded-3xl border border-current opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none ${col.accentText}`}
                  />
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}