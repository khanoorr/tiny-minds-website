import { motion } from 'framer-motion';

export interface FloatingElementProps {
  content: string;
  className?: string;
  size?: string;
  delay?: number;
  duration?: number;
  color?: string;
  opacity?: number;
  rotate?: number;
  x?: number;
  y?: number;
  floatRange?: number;
}

export function FloatingElement({
  content,
  className = '',
  size = 'text-2xl',
  delay = 0,
  duration = 6,
  color = 'var(--color-coral)',
  opacity = 0.15,
  rotate = 0,
  floatRange = 20,
}: FloatingElementProps) {
  return (
    <motion.span
      className={`absolute select-none pointer-events-none font-display font-bold leading-none ${size} ${className}`}
      style={{ color, opacity, rotate, textShadow: '0 10px 30px rgba(41,39,57,0.08)' }}
      aria-hidden="true"
      animate={{
        y: [-floatRange / 2, floatRange / 2, -floatRange / 2],
        rotate: [rotate - 3, rotate + 3, rotate - 3],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {content}
    </motion.span>
  );
}

export interface FloatingConfig {
  content: string;
  className: string;
  size?: string;
  delay?: number;
  duration?: number;
  color?: string;
  opacity?: number;
  rotate?: number;
  floatRange?: number;
}

export function FloatingElements({ elements }: { elements: FloatingConfig[] }) {
  return (
    <>
      {elements.map((el, i) => (
        <FloatingElement key={i} {...el} />
      ))}
    </>
  );
}
