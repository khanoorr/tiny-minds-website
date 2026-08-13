import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { FloatingElements } from '../FloatingElements/FloatingElements';
import { getWhatsAppUrl } from '../../config/school';
import { analytics } from '../../lib/analytics';
import type { FloatingConfig } from '../FloatingElements/FloatingElements';

const admissionFloating: FloatingConfig[] = [
  { content: 'A', className: 'top-[10%] left-[5%] hidden md:block', size: 'text-4xl', color: 'rgba(255,255,255,0.15)', delay: 0 },
  { content: 'B', className: 'bottom-[20%] right-[8%] hidden md:block', size: 'text-3xl', color: 'rgba(255,255,255,0.1)', delay: 1 },
  { content: 'C', className: 'top-[30%] right-[15%] hidden lg:block', size: 'text-2xl', color: 'rgba(255,255,255,0.08)', delay: 0.5 },
  { content: '*', className: 'top-[15%] right-[5%] hidden md:block', size: 'text-2xl', color: 'rgba(255,255,255,0.12)', delay: 1.5 },
  { content: '1', className: 'bottom-[15%] left-[10%] hidden lg:block', size: 'text-3xl', color: 'rgba(255,255,255,0.1)', delay: 2 },
  { content: '2', className: 'top-[50%] left-[3%] hidden lg:block', size: 'text-2xl', color: 'rgba(255,255,255,0.08)', delay: 0.8 },
  { content: '3', className: 'bottom-[30%] right-[3%] hidden lg:block', size: 'text-4xl', color: 'rgba(255,255,255,0.1)', delay: 1.2 },
];

export function Admissions() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  const handleBookVisit = () => {
    analytics.bookVisitClick('admissions');
    const el = document.getElementById('enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative py-12 md:py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, var(--color-coral) 0%, #FF6B6B 50%, var(--color-coral-dark) 100%)',
      }}
    >
      <FloatingElements elements={admissionFloating} />

      <motion.div
        ref={ref}
        className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-5 text-balance"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Ready to Begin Their Beautiful Journey?
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-white/85 mb-7 md:mb-8 leading-relaxed max-w-xl mx-auto text-pretty">
          Come visit us, meet our teachers and discover a place where your little one can learn, play and grow.
        </p>
        <div className="mx-auto grid max-w-sm grid-cols-1 gap-2 sm:max-w-none sm:grid-cols-[auto_auto] sm:justify-center sm:gap-3">
          <button
            onClick={handleBookVisit}
            className="tm-action group flex min-h-11 items-center gap-2 px-5 sm:px-7 py-3 rounded-full bg-white font-semibold text-sm sm:text-base text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-xl w-full sm:w-auto justify-center"
            style={{ color: 'var(--color-brand-red)' }}
            id="admissions-book-visit"
          >
            <span className="sm:hidden">Book Visit</span>
            <span className="hidden sm:inline">Book a School Visit</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.whatsappClick('admissions')}
            className="tm-action group flex min-h-11 items-center gap-2 px-5 sm:px-7 py-3 rounded-full border-2 border-white text-white font-semibold text-sm sm:text-base text-center transition-all duration-300 hover:bg-white/10 w-full sm:w-auto justify-center"
            id="admissions-whatsapp"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">WhatsApp the School</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
