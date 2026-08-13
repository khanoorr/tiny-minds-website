import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Palette,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { FloatingElements } from '../FloatingElements/FloatingElements';
import { heroFloatingElements } from '../../data/floatingElements';
import { getWhatsAppUrl } from '../../config/school';
import { analytics } from '../../lib/analytics';

const heroStats = [
  { value: '10+', label: 'Years' },
  { value: '15+', label: 'Activities' },
  { value: '2-5', label: 'Age Group' },
];

export function Hero() {
  const handleBookVisit = () => {
    analytics.bookVisitClick('hero');
    const el = document.getElementById('enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    analytics.whatsappClick('hero');
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden md:min-h-screen"
      style={{ background: 'var(--hero-bg)' }}
    >
      <div className="absolute inset-0 opacity-70">
        <div
          className="absolute left-[-16rem] top-[-12rem] h-[24rem] w-[24rem] rounded-full blur-3xl md:left-[-12rem] md:top-[-10rem] md:h-[30rem] md:w-[30rem]"
          style={{ background: 'rgba(215,25,47,0.18)' }}
        />
        <div
          className="absolute right-[-16rem] top-[8rem] h-[22rem] w-[22rem] rounded-full blur-3xl md:right-[-10rem] md:h-[28rem] md:w-[28rem]"
          style={{ background: 'rgba(18,169,206,0.24)' }}
        />
        <div
          className="absolute bottom-[-14rem] left-[28%] h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: 'rgba(79,189,75,0.18)' }}
        />
      </div>

      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(31,26,112,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(31,26,112,0.08) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 72%, transparent 100%)',
        }}
      />

      <FloatingElements elements={heroFloatingElements} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-20 sm:px-6 md:px-8 md:pb-24 md:pt-32">
        <div className="grid items-center gap-7 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 xl:gap-[4.5rem]">
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold shadow-sm sm:text-sm md:mb-6"
              style={{
                background: 'rgba(255,255,255,0.88)',
                color: 'var(--color-brand-red)',
                border: '1px solid rgba(215,25,47,0.2)',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Sparkles className="h-4 w-4" />
              Admissions Open 2026-27
            </motion.div>

            <h1
              className="mb-4 text-[2.45rem] font-bold leading-[1.03] text-balance sm:text-5xl md:mb-6 md:text-6xl lg:text-[4rem] xl:text-7xl"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
            >
              Where <span style={{ color: 'var(--color-brand-red)' }}>Tiny Minds</span>{' '}
              <span className="relative inline-block">
                Begin to
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <motion.path
                    d="M2 8C30 3 70 2 100 4C130 6 170 8 198 3"
                    stroke="var(--color-brand-red)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1, duration: 1, ease: 'easeInOut' }}
                  />
                </svg>
              </span>{' '}
              <span style={{ color: 'var(--color-brand-blue)' }}>Grow</span>
            </h1>

            <motion.p
              className="mx-auto mb-5 max-w-xl text-sm leading-relaxed text-pretty sm:text-base md:mb-8 md:text-lg lg:mx-0"
              style={{ color: 'var(--color-text-light)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Nurturing young minds with joyful play, caring teachers, creative activities,
              and a safe first-school experience since 2012.
            </motion.p>

            <motion.div
              className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:items-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <button
                onClick={handleBookVisit}
                className="tm-action group flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-xl sm:w-auto sm:px-7 sm:text-base"
                style={{ background: 'var(--color-brand-red)', boxShadow: '0 8px 25px rgba(215,25,47,0.28)' }}
                id="hero-book-visit"
              >
                <span className="sm:hidden">Book Visit</span>
                <span className="hidden sm:inline">Book a School Visit</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsApp}
                className="tm-action group flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 px-6 py-3 text-center text-sm font-semibold transition-all duration-300 hover:scale-[1.03] sm:w-auto sm:px-7 sm:text-base"
                style={{
                  borderColor: 'var(--color-brand-blue)',
                  color: 'var(--color-brand-blue)',
                  background: 'rgba(255,255,255,0.88)',
                  boxShadow: '0 8px 22px rgba(9,124,157,0.12)',
                }}
                id="hero-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </motion.div>

            <motion.div
              className="mt-5 grid grid-cols-1 items-center justify-center gap-3 sm:grid-cols-[auto_1fr] sm:gap-5 md:mt-8 lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="inline-flex items-center justify-center gap-2 rounded-full bg-white/75 px-3 py-2 shadow-sm">
                <UsersRound className="h-4 w-4 text-[var(--color-brand-red)]" />
                <span className="text-sm font-bold text-[var(--color-text)]">500+</span>
              </div>
              <p className="text-center text-sm sm:text-left" style={{ color: 'var(--color-text-muted)' }}>
                Trusted by happy families across Malad West
              </p>
            </motion.div>

            <motion.div
              className="mx-auto mt-6 hidden max-w-md grid-cols-3 gap-2 sm:grid lg:mx-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05 }}
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-white/70 px-3 py-3 text-center shadow-sm">
                  <p className="text-lg font-bold leading-none text-[var(--color-brand-red)]" style={{ fontFamily: 'var(--font-display)' }}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <div className="absolute -inset-2 rounded-[1.5rem] bg-white/55 shadow-2xl sm:-inset-3" />
            <div className="absolute -right-4 -top-4 h-24 w-24 rotate-12 rounded-xl bg-[var(--color-yellow)]/80" />
            <div className="absolute -bottom-4 -left-4 h-28 w-28 -rotate-12 rounded-xl bg-[var(--color-mint)]/50" />

            <div className="relative overflow-hidden rounded-[1.25rem] shadow-2xl ring-4 ring-white/70">
              <div className="grid grid-cols-1 gap-2 bg-white p-2 sm:grid-cols-[1fr_0.72fr]">
                <img
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=700&h=620&fit=crop&crop=face"
                  alt="Happy children learning and playing together in a bright classroom"
                  className="h-[14rem] w-full rounded-xl object-cover sm:h-full sm:min-h-[22rem] lg:min-h-[30rem]"
                  width={700}
                  height={620}
                  loading="eager"
                />
                <div className="hidden gap-2 sm:grid">
                  <img
                    src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=380&h=300&fit=crop"
                    alt="Children reading together in class"
                    className="h-full min-h-0 w-full rounded-xl object-cover"
                    width={380}
                    height={300}
                    loading="eager"
                  />
                  <div className="rounded-xl bg-[var(--color-brand-blue)] p-4 text-left text-white">
                    <p className="text-2xl font-bold leading-none sm:text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
                      Play
                    </p>
                    <p className="mt-1 text-xs text-white/75 sm:text-sm">learn, laugh and grow every day</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="absolute -bottom-5 left-4 hidden rounded-xl p-3 shadow-lg sm:block md:-left-7 md:p-4 glass"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: 'var(--color-mint-light)', color: 'var(--color-mint-dark)' }}>
                  <Palette className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Creative Learning</p>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>15+ Activities</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-5 right-4 hidden rounded-xl p-3 shadow-lg sm:block md:-right-6 md:p-4 glass"
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: 'var(--color-coral-light)', color: 'var(--color-coral-dark)' }}>
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Safe & Caring</p>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Child-first approach</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full">
          <path
            d="M0 40C240 70 480 10 720 40C960 70 1200 10 1440 40V80H0V40Z"
            fill="var(--color-warm-white)"
          />
        </svg>
      </div>
    </section>
  );
}
