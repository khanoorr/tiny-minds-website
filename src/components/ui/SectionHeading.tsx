import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({ title, subtitle, align = 'center', light = false }: SectionHeadingProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      className={`mb-7 md:mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <h2
        className={`text-[1.65rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2.5 md:mb-4 text-balance ${light ? 'text-white' : ''}`}
        style={{ fontFamily: 'var(--font-display)', color: light ? 'white' : 'var(--color-text)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed text-pretty ${align === 'center' ? 'mx-auto' : ''}`}
          style={{ color: light ? 'rgba(255,255,255,0.8)' : 'var(--color-text-light)' }}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-3 md:mt-5 h-1 w-12 md:w-16 rounded-full ${align === 'center' ? 'mx-auto' : ''}`}
        style={{ background: 'var(--color-coral)' }}
      />
    </motion.div>
  );
}
