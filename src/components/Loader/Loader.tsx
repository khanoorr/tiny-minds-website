import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = ['A', 'B', 'C', '1', '2', '3', '*'];
  const colors = [
    'var(--color-coral)',
    'var(--color-sky)',
    'var(--color-mint)',
    'var(--color-yellow)',
    'var(--color-lavender)',
    'var(--color-coral)',
    'var(--color-yellow)',
  ];

  useEffect(() => {
    if (currentIndex < items.length) {
      const timer = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 150);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 400);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, items.length, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6"
      style={{ background: 'var(--color-warm-white)' }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="flex items-center gap-3">
        <AnimatePresence mode="popLayout">
          {items.slice(0, currentIndex).map((item, i) => (
            <motion.span
              key={item}
              className="text-4xl md:text-5xl font-bold select-none"
              style={{ fontFamily: 'var(--font-display)', color: colors[i] }}
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 12, stiffness: 200 }}
            >
              {item}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      <motion.div
        className="w-32 h-1 rounded-full overflow-hidden"
        style={{ background: 'var(--color-cream-dark)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'var(--color-coral)' }}
          initial={{ width: '0%' }}
          animate={{ width: `${(currentIndex / items.length) * 100}%` }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </motion.div>
  );
}
