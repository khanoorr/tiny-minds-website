import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { features } from '../../data/features';

const colors = [
  { bg: 'var(--color-coral-light)', text: 'var(--color-coral-dark)', accent: 'var(--color-coral)' },
  { bg: 'var(--color-sky-light)', text: 'var(--color-sky-dark)', accent: 'var(--color-sky)' },
  { bg: 'var(--color-mint-light)', text: 'var(--color-mint-dark)', accent: 'var(--color-mint)' },
  { bg: 'var(--color-lavender-light)', text: 'var(--color-lavender-dark)', accent: 'var(--color-lavender)' },
  { bg: 'var(--color-peach-light)', text: 'var(--color-coral-dark)', accent: 'var(--color-peach)' },
  { bg: 'var(--color-sky-light)', text: 'var(--color-sky-dark)', accent: 'var(--color-sky)' },
];

export function WhyChooseUs() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon className="w-6 h-6" /> : null;
  };

  return (
    <section className="section-padding relative" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Why Families Choose Us"
          subtitle="Here's what makes Tiny Minds Pre School a special place for your child."
        />

        <div ref={ref} className="grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, i) => {
            const color = colors[i % colors.length];
            return (
              <motion.div
                key={feature.id}
                className="bg-white rounded-xl p-4 md:p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="w-10 h-10 md:w-14 md:h-14 rounded-lg flex items-center justify-center mb-3 md:mb-4"
                  style={{ background: color.bg, color: color.text }}
                >
                  {getIcon(feature.icon)}
                </div>
                <h3
                  className="text-base md:text-lg font-bold mb-1.5 md:mb-2"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                >
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
