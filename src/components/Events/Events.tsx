import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { events } from '../../data/events';

export function Events() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="events" className="section-padding relative" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Upcoming Events"
          subtitle="Celebrations, activities and special days that bring our school community together."
        />

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  width={500}
                  height={160}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                {/* Date badge */}
                <div
                  className="absolute top-3 left-3 w-14 h-14 rounded-xl flex flex-col items-center justify-center text-white shadow-lg"
                  style={{ background: 'var(--color-coral)' }}
                >
                  <span className="text-lg font-bold leading-none" style={{ fontFamily: 'var(--font-display)' }}>
                    {event.day}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-wider">{event.month}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="text-base font-bold mb-2"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                >
                  {event.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                  {event.description}
                </p>
                <div className="flex items-center gap-1.5 mt-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{event.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
