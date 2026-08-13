import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { campusAreas } from '../../data/campus';

export function Campus() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section className="section-padding relative" style={{ background: 'var(--color-warm-white)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="A Place Made for Little Explorers"
          subtitle="Every corner of our campus is designed to inspire wonder, learning and safe exploration."
        />

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {campusAreas.map((area, i) => (
            <motion.div
              key={area.id}
              className={`group relative rounded-xl overflow-hidden cursor-default ${
                i === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className={`relative overflow-hidden ${i === 0 ? 'h-64 sm:h-72 lg:h-full' : 'h-56 sm:h-60'}`}>
                <img
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  width={600}
                  height={400}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <h3
                    className="text-lg font-bold text-white mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {area.title}
                  </h3>
                  <p className="text-sm text-white/80">{area.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
