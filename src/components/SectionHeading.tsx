import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}

export default function SectionHeading({ title, subtitle, icon }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center text-center mb-16">
      {icon && (
        <motion.div
          className="mb-4 text-accent-primary"
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {icon}
        </motion.div>
      )}
      <motion.h2
        className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="heading-underline in-view">{title}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          className="mt-6 text-text-secondary text-lg max-w-2xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
