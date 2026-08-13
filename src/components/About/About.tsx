import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { SectionHeading } from '../ui/SectionHeading';

const stats = [
  { value: 10, suffix: '+', label: 'Years of Experience', color: 'var(--color-coral)' },
  { value: 500, suffix: '+', label: 'Happy Families', color: 'var(--color-sky)' },
  { value: 1000, suffix: '+', label: 'Little Learners', color: 'var(--color-mint)' },
  { value: 15, suffix: '+', label: 'Learning Activities', color: 'var(--color-yellow)' },
];

export function About() {
  const [statsRef, statsInView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [contentRef, contentInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="about" className="section-padding relative" style={{ background: 'var(--color-warm-white)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="More Than a School. A Second Home."
          subtitle="Where every child is known, valued and inspired to reach their full potential in a nurturing, creative environment."
        />

        <div
          ref={contentRef}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20"
        >
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={contentInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="relative rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=600&h=450&fit=crop"
                alt="Children reading and learning together in a colorful classroom"
                className="w-full h-auto object-cover aspect-[4/3]"
                width={600}
                height={450}
                loading="lazy"
              />
            </div>
            {/* Decorative frame */}
            <div
              className="absolute -bottom-3 -right-3 w-full h-full rounded-xl -z-10"
              style={{ background: 'var(--color-coral-light)' }}
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={contentInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            <h3
              className="text-xl md:text-2xl font-bold mb-4 text-balance"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
            >
              Nurturing curiosity, confidence and kindness since 2012.
            </h3>
            <div className="space-y-4 text-[var(--color-text-light)] leading-relaxed">
              <p>
                At Tiny Minds Pre School, we believe every child is unique. Our child-centered philosophy puts
                your little one at the heart of everything we do - from thoughtfully designed classrooms
                to carefully planned learning experiences.
              </p>
              <p>
                Our mission is to create a safe, joyful and stimulating environment where children
                develop a lifelong love for learning through play, exploration and creative expression.
              </p>
              <p>
                We envision a world where every child feels confident, curious and capable - ready to
                take on primary school and beyond with enthusiasm and resilience.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {['Child-First Learning', 'Play-Based Curriculum', 'Safe Environment', 'Creative Growth'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full text-xs font-medium"
                    style={{ background: 'var(--color-cream)', color: 'var(--color-text-light)' }}
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 rounded-2xl"
              style={{ background: 'var(--color-cream)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div
                className="text-3xl md:text-4xl font-bold mb-1"
                style={{ fontFamily: 'var(--font-display)', color: stat.color }}
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} isInView={statsInView} />
              </div>
              <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
