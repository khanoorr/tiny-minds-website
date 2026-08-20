import { motion } from 'framer-motion';
import { Heart, Quote, Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { testimonials } from '../../data/testimonials';

export function Testimonials() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="tm-testimonials section-padding relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          title="What Parents Say"
          subtitle="Real stories from families who see their children growing happier, braver and more curious every day."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto mb-8 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3 md:mb-10">
            {[
              { value: '500+', label: 'Happy families' },
              { value: '4.9/5', label: 'Parent satisfaction' },
              { value: '10+', label: 'Years of trust' },
            ].map((item) => (
              <div
                key={item.label}
                className="tm-testimonial-stat flex items-center justify-center gap-3 rounded-lg px-4 py-3"
              >
                <Heart className="h-4 w-4 flex-shrink-0 text-[var(--color-coral)]" fill="currentColor" />
                <div>
                  <p className="text-base font-bold leading-none text-[var(--color-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="tm-testimonials-swiper pb-14"
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={t.id}>
                <motion.div
                  className="tm-testimonial-card group relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-lg p-5 transition-all duration-300 hover:-translate-y-1 md:min-h-[22rem] md:p-6"
                  initial={{ opacity: 0, y: 28 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                >
                  <div className="tm-testimonial-accent" />
                  <div className="relative mb-5 flex items-center justify-between gap-4">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="h-4 w-4 text-[var(--color-yellow)]"
                          fill="currentColor"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-9 w-9 flex-shrink-0 text-[var(--color-coral)] opacity-35"
                      fill="currentColor"
                    />
                  </div>

                  <p
                    className="relative mb-6 flex-1 text-sm italic leading-relaxed md:text-[0.95rem] lg:text-base"
                    style={{ color: 'var(--color-text-light)' }}
                  >
                    "{t.quote}"
                  </p>

                  <div className="tm-testimonial-author relative flex items-center gap-3 border-t pt-4">
                    <div
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-base font-bold text-white shadow-sm"
                      style={{
                        background: index % 2 === 0 ? 'var(--color-coral)' : 'var(--color-brand-blue)',
                      }}
                    >
                      {t.parentName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                        {t.parentName}
                      </p>
                      <p className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                        Parent - {t.childClass}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
