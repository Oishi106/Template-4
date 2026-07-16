import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { projects, type Project } from '../data/portfolio';

const filters = ['All', 'Frontend', 'Backend', 'Full Stack'] as const;
type Filter = (typeof filters)[number];

const CARD_COLORS = [
  { badge: 'text-orange-400', border: 'hover:border-orange-500/30', glow: 'bg-orange-500/10', tag: 'hover:border-orange-500/30' },
  { badge: 'text-amber-400', border: 'hover:border-amber-500/30', glow: 'bg-amber-500/10', tag: 'hover:border-amber-500/30' },
  { badge: 'text-red-400', border: 'hover:border-red-500/30', glow: 'bg-red-500/10', tag: 'hover:border-red-500/30' },
];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative section-padding overflow-hidden">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-orange-500/20 via-red-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          title="Projects"
          subtitle="A selection of things I've built"
          icon={<FolderGit2 size={28} />}
        />

        {/* Filters */}
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  filter === f
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white neon-glow'
                    : 'glass text-text-secondary hover:text-text-primary border-border-subtle'
                }`}
                data-cursor-hover
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Project grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} colorIdx={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, colorIdx }: { project: Project; colorIdx: number }) {
  const col = CARD_COLORS[colorIdx % CARD_COLORS.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      className={`glass-card overflow-hidden group relative transition-colors ${col.border}`}
      data-cursor-hover
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent" />

        {/* Category badge */}
        <div className={`absolute top-4 right-4 glass-strong px-3 py-1 rounded-full text-xs font-mono ${col.badge}`}>
          {project.category}
        </div>

        {/* Glow on hover */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${col.glow}`} />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3 className={`font-display text-xl font-bold text-text-primary group-hover:${col.badge} transition-colors`}>
          {project.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={`px-2.5 py-1 rounded-lg bg-white/5 border border-border-subtle text-text-secondary text-xs font-mono transition-colors ${col.tag}`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="project-btn project-btn-code flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl glass text-text-secondary transition-colors text-sm font-medium"
            data-cursor-hover
          >
            <motion.span
              whileHover={{ rotate: -18, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            >
              <FaGithub size={16} />
            </motion.span>
            Code
          </motion.a>
          <motion.a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="project-btn project-btn-live flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-colors text-sm font-medium"
            data-cursor-hover
          >
            <motion.span
              whileHover={{ x: 2, y: -2, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            >
              <ExternalLink size={16} />
            </motion.span>
            Live Demo
          </motion.a>
        </div>
      </div>

      {/* Animated border */}
      <div className={`absolute inset-0 rounded-3xl border border-current opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none ${col.badge}`} />
    </motion.div>
  );
}