import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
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
    <section className="section-padding relative overflow-hidden" style={{ background: 'var(--color-warm-white)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="What Parents Say"
          subtitle="Hear from the families who trust us with their most precious ones."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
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
            className="pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div
                  className="bg-white rounded-xl p-5 md:p-6 h-full flex flex-col shadow-sm"
                >
                  <Quote
                    className="w-8 h-8 mb-4 flex-shrink-0"
                    style={{ color: 'var(--color-coral-light)' }}
                    fill="var(--color-coral-light)"
                  />
                  <p
                    className="text-sm md:text-base leading-relaxed flex-1 italic mb-5"
                    style={{ color: 'var(--color-text-light)' }}
                  >
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--color-cream)' }}>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                      style={{ background: 'var(--color-coral)' }}
                    >
                      {t.parentName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>
                        {t.parentName}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        Parent - {t.childClass}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
