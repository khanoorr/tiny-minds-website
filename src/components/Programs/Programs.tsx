import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { programs } from '../../data/programs';
import { analytics } from '../../lib/analytics';
import { getWhatsAppUrl } from '../../config/school';
import { FloatingElements } from '../FloatingElements/FloatingElements';
import { sectionFloatingElements } from '../../data/floatingElements';

export function Programs() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  const handleAsk = (programTitle: string) => {
    analytics.programEnquiry(programTitle);
  };

  return (
    <section
      id="programs"
      className="section-padding relative overflow-hidden"
      style={{ background: 'var(--color-cream)' }}
    >
      <FloatingElements elements={sectionFloatingElements} />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Our Programs"
          subtitle="Thoughtfully designed programs for every stage of your child's early learning journey."
        />

        <div ref={ref} className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              className="group relative grid grid-cols-[6.5rem_1fr] overflow-hidden rounded-xl bg-white shadow-sm transition-shadow duration-500 hover:shadow-xl sm:block"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <div className="relative h-full min-h-[10.5rem] overflow-hidden sm:h-48 sm:min-h-0 lg:h-44 xl:h-48">
                <img
                  src={program.image}
                  alt={`${program.title} program for children ${program.age}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  width={400}
                  height={208}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=208&fit=crop`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <span
                  className="absolute left-2 top-2 rounded-full px-2 py-1 text-[10px] font-semibold leading-none text-white sm:left-4 sm:top-4 sm:px-3 sm:text-xs"
                  style={{ background: program.color }}
                >
                  {program.age}
                </span>
              </div>

              <div className="p-4 sm:p-5 lg:p-6">
                <h3
                  className="mb-1 text-lg font-bold sm:mb-2 sm:text-xl"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                >
                  {program.title}
                </h3>
                <p className="mb-3 line-clamp-2 text-xs leading-relaxed sm:mb-4 sm:line-clamp-none sm:text-sm" style={{ color: 'var(--color-text-light)' }}>
                  {program.description}
                </p>

                <ul className="mb-4 hidden space-y-1.5 sm:block lg:mb-5">
                  {program.learningFocus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: program.color }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={getWhatsAppUrl(`Hello, I would like to know more about the ${program.title} program.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleAsk(program.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all duration-300 group/link sm:gap-2 sm:text-sm"
                  style={{ color: program.color }}
                >
                  Ask Program
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1 sm:h-4 sm:w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
