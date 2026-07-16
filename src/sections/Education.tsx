import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, Calendar } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { education } from '../data/portfolio';

const ITEM_COLORS = [
  { icon: 'bg-orange-500/15 text-orange-400', border: 'hover:border-orange-500/30', dot: 'bg-orange-500', meta: 'text-orange-400' },
  { icon: 'bg-amber-500/15 text-amber-400', border: 'hover:border-amber-500/30', dot: 'bg-amber-500', meta: 'text-amber-400' },
  { icon: 'bg-red-500/15 text-red-400', border: 'hover:border-red-500/30', dot: 'bg-red-500', meta: 'text-red-400' },
];

export default function Education() {
  return (
    <section id="education" className="relative section-padding overflow-hidden">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-orange-500/20 via-red-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-5xl mx-auto">
        <SectionHeading
          title="Education"
          subtitle="My academic journey"
          icon={<GraduationCap size={28} />}
        />

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2"
            style={{
              background:
                'linear-gradient(to bottom, rgba(255,107,74,0.95) 0%, rgba(255,135,92,0.75) 45%, rgba(255,107,74,0.28) 100%)',
              boxShadow: '0 0 14px rgba(255,107,74,0.35)',
            }}
          />

          <div className="space-y-12">
            {education.map((edu, idx) => {
              const col = ITEM_COLORS[idx % ITEM_COLORS.length];
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div
                    className={`absolute left-4 md:left-1/2 top-6 w-4 h-4 rounded-full neon-glow md:-translate-x-1/2 z-10 ${col.dot}`}
                  />

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />

                  {/* Card */}
                  <div className="flex-1 pl-12 md:pl-0 md:px-8">
                    <div className={`glass-card p-6 transition-colors group ${col.border}`}>
                      <div className="flex items-start gap-3 mb-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${col.icon}`}
                        >
                          <GraduationCap size={24} />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-text-primary">{edu.institution}</h3>
                          <p className={`text-sm font-mono ${col.meta}`}>{edu.degree}</p>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-text-secondary">
                          <Award size={14} className={col.meta} />
                          <span>CGPA: <span className="text-text-primary font-semibold">{edu.cgpa}</span></span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary">
                          <Calendar size={14} className={col.meta} />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary">
                          <MapPin size={14} className={col.meta} />
                          <span>{edu.status}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}