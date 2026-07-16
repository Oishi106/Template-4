import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  return (
    <AnimatePresence>
      <motion.div
        className="loader-container"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="loader-ring" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-accent-primary font-display text-xl font-bold">AR</span>
            </div>
          </div>
          <motion.p
            className="text-text-secondary font-mono text-sm tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Loading Portfolio…
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
