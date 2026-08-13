import { useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { learningSteps } from '../../data/learningSteps';

export function LearningApproach() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const activeStep = learningSteps[activeIndex];

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  const stepColors = [
    'var(--color-coral)',
    'var(--color-sky)',
    'var(--color-mint)',
    'var(--color-yellow)',
    'var(--color-lavender)',
  ];

  return (
    <section id="learning" className="section-padding relative" style={{ background: 'var(--color-warm-white)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Learning Through Wonder"
          subtitle="Our five-step approach turns everyday moments into magical learning experiences."
        />

        <div ref={ref} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Steps Navigation */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {learningSteps.map((step, i) => (
              <button
                key={step.id}
                onClick={() => setActiveIndex(i)}
                className={`w-full flex items-start gap-3 sm:gap-4 p-4 md:p-5 rounded-xl text-left transition-all duration-300 ${
                  i === activeIndex ? 'shadow-lg scale-[1.02]' : 'hover:bg-white/60'
                }`}
                style={{
                  background: i === activeIndex ? 'white' : 'transparent',
                  borderLeft: i === activeIndex ? `4px solid ${stepColors[i]}` : '4px solid transparent',
                }}
              >
                <div
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{
                    background: i === activeIndex ? stepColors[i] : 'var(--color-cream)',
                    color: i === activeIndex ? 'white' : stepColors[i],
                  }}
                >
                  {getIcon(step.icon)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-bold"
                      style={{ color: stepColors[i] }}
                    >
                      {step.number}
                    </span>
                    <h3
                      className="text-base sm:text-lg font-bold leading-tight"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                    >
                      {step.title}
                    </h3>
                  </div>
                  {i === activeIndex && (
                    <motion.p
                      className="text-sm mt-1 leading-relaxed"
                      style={{ color: 'var(--color-text-light)' }}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                    >
                      {step.description}
                    </motion.p>
                  )}
                </div>
              </button>
            ))}
          </motion.div>

          {/* Active Step Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              key={activeStep.id}
              className="rounded-xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={activeStep.image}
                alt={`${activeStep.title} - ${activeStep.description.slice(0, 60)}`}
                className="w-full h-auto object-cover aspect-[4/3]"
                width={600}
                height={450}
                loading="lazy"
              />
            </motion.div>

            {/* Step indicator */}
            <div
              className="absolute -bottom-3 -right-3 w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg"
              style={{ background: stepColors[activeIndex], fontFamily: 'var(--font-display)' }}
            >
              {activeStep.number}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
