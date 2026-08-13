import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { activities } from '../../data/activities';

const colors = [
  { bg: 'var(--color-coral-light)', text: 'var(--color-coral-dark)', accent: 'var(--color-coral)' },
  { bg: 'var(--color-sky-light)', text: 'var(--color-sky-dark)', accent: 'var(--color-sky)' },
  { bg: 'var(--color-mint-light)', text: 'var(--color-mint-dark)', accent: 'var(--color-mint)' },
  { bg: 'var(--color-lavender-light)', text: 'var(--color-lavender-dark)', accent: 'var(--color-lavender)' },
  { bg: 'var(--color-peach-light)', text: 'var(--color-coral-dark)', accent: 'var(--color-peach)' },
  { bg: 'var(--color-mint-light)', text: 'var(--color-mint-dark)', accent: 'var(--color-mint)' },
  { bg: 'var(--color-sky-light)', text: 'var(--color-sky-dark)', accent: 'var(--color-sky)' },
  { bg: 'var(--color-coral-light)', text: 'var(--color-coral-dark)', accent: 'var(--color-coral)' },
];

export function Activities() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon className="w-6 h-6" /> : null;
  };

  return (
    <section id="activities" className="section-padding relative" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Enriching Activities"
          subtitle="A diverse range of activities that develop the whole child - mind, body and heart."
        />

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {activities.map((activity, i) => {
            const color = colors[i % colors.length];
            return (
              <motion.div
                key={activity.id}
                className="group relative bg-white rounded-xl p-3.5 md:p-6 text-center cursor-default transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                <div
                  className="w-10 h-10 md:w-14 md:h-14 rounded-lg flex items-center justify-center mx-auto mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: color.bg, color: color.text }}
                >
                  {getIcon(activity.icon)}
                </div>
                <h3
                  className="text-xs md:text-base font-bold mb-1"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                >
                  {activity.title}
                </h3>
                <p className="text-[11px] md:text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  {activity.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
