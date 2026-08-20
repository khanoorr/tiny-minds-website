import type { FloatingConfig } from '../components/FloatingElements/FloatingElements';

export const heroFloatingElements: FloatingConfig[] = [
  { content: 'A', className: 'top-[12%] left-[4%] md:left-[6%]', size: 'text-3xl md:text-6xl', delay: 0, duration: 7, color: 'var(--color-brand-red)', opacity: 0.16, rotate: -15, floatRange: 28 },
  { content: 'B', className: 'top-[33%] left-[7%] md:left-[11%]', size: 'text-2xl md:text-4xl', delay: 1.2, duration: 8, color: 'var(--color-yellow)', opacity: 0.18, rotate: 10, floatRange: 20 },
  { content: 'C', className: 'bottom-[18%] left-[3%] md:left-[8%]', size: 'text-2xl md:text-5xl', delay: 0.8, duration: 6.8, color: 'var(--color-mint)', opacity: 0.16, rotate: -8, floatRange: 26 },
  { content: 'D', className: 'hidden sm:block top-[57%] left-[18%]', size: 'text-xl md:text-3xl', delay: 2.4, duration: 7.5, color: 'var(--color-lavender)', opacity: 0.1, rotate: 18, floatRange: 18 },
  { content: 'E', className: 'hidden md:block top-[18%] left-[42%]', size: 'text-3xl', delay: 1.7, duration: 8.2, color: 'var(--color-brand-blue)', opacity: 0.1, rotate: -22, floatRange: 24 },
  { content: 'F', className: 'hidden md:block top-[11%] left-[29%]', size: 'text-2xl md:text-4xl', delay: 2.2, duration: 7.6, color: 'var(--color-mint)', opacity: 0.1, rotate: 14, floatRange: 22 },
  { content: 'G', className: 'hidden lg:block top-[26%] left-[52%]', size: 'text-5xl', delay: 0.4, duration: 9.2, color: 'var(--color-coral)', opacity: 0.08, rotate: -18, floatRange: 28 },
  { content: 'K', className: 'hidden sm:block bottom-[9%] left-[22%]', size: 'text-2xl md:text-4xl', delay: 3, duration: 8.4, color: 'var(--color-brand-blue)', opacity: 0.1, rotate: 16, floatRange: 24 },
  { content: 'M', className: 'hidden lg:block bottom-[14%] left-[49%]', size: 'text-4xl', delay: 1.4, duration: 7.1, color: 'var(--color-lavender)', opacity: 0.08, rotate: -12, floatRange: 20 },
  { content: 'P', className: 'hidden md:block top-[63%] right-[31%]', size: 'text-2xl md:text-4xl', delay: 2.7, duration: 8.6, color: 'var(--color-yellow)', opacity: 0.12, rotate: 10, floatRange: 24 },
  { content: 'R', className: 'hidden lg:block top-[9%] right-[39%]', size: 'text-3xl', delay: 3.6, duration: 7.9, color: 'var(--color-coral-dark)', opacity: 0.08, rotate: 18, floatRange: 18 },
  { content: 'Z', className: 'hidden md:block bottom-[8%] right-[43%]', size: 'text-2xl md:text-3xl', delay: 0.9, duration: 8.1, color: 'var(--color-mint-dark)', opacity: 0.08, rotate: -20, floatRange: 22 },
  { content: '1', className: 'top-[18%] right-[5%] md:right-[8%]', size: 'text-2xl md:text-5xl', delay: 2, duration: 7.2, color: 'var(--color-yellow)', opacity: 0.15, rotate: 12, floatRange: 26 },
  { content: '2', className: 'top-[47%] right-[3%] md:right-[5%]', size: 'text-xl md:text-4xl', delay: 1, duration: 8.5, color: 'var(--color-lavender)', opacity: 0.13, rotate: -10, floatRange: 22 },
  { content: '3', className: 'bottom-[22%] right-[5%] md:right-[12%]', size: 'text-3xl md:text-6xl', delay: 0.5, duration: 6.5, color: 'var(--color-brand-red)', opacity: 0.13, rotate: 15, floatRange: 30 },
  { content: '4', className: 'hidden sm:block bottom-[10%] right-[28%]', size: 'text-xl md:text-3xl', delay: 2.8, duration: 9, color: 'var(--color-sky-dark)', opacity: 0.09, rotate: -16, floatRange: 20 },
  { content: '5', className: 'hidden lg:block top-[72%] left-[42%]', size: 'text-4xl', delay: 3.2, duration: 7.8, color: 'var(--color-yellow)', opacity: 0.1, rotate: 20, floatRange: 24 },
  { content: '*', className: 'top-[10%] right-[23%] md:right-[26%]', size: 'text-lg md:text-3xl', delay: 1.8, duration: 6.6, color: 'var(--color-yellow)', opacity: 0.18, rotate: 8, floatRange: 18 },
  { content: '+', className: 'bottom-[31%] left-[15%] md:left-[20%]', size: 'text-base md:text-2xl', delay: 2.5, duration: 7.4, color: 'var(--color-coral)', opacity: 0.14, rotate: 45, floatRange: 22 },
  { content: 'x', className: 'hidden md:block top-[38%] right-[22%]', size: 'text-2xl', delay: 3.4, duration: 8.8, color: 'var(--color-mint)', opacity: 0.12, rotate: -12, floatRange: 18 },
  { content: '=', className: 'hidden lg:block bottom-[38%] right-[39%]', size: 'text-3xl', delay: 1.1, duration: 7.7, color: 'var(--color-coral-dark)', opacity: 0.08, rotate: 9, floatRange: 18 },
];

export const sectionFloatingElements: FloatingConfig[] = [
  { content: 'A', className: 'top-[10%] right-[2%] md:right-[5%]', size: 'text-xl md:text-3xl', delay: 0, color: 'var(--color-coral)', opacity: 0.08, rotate: -12 },
  { content: 'B', className: 'bottom-[15%] left-[2%] md:left-[5%]', size: 'text-lg md:text-2xl', delay: 1, color: 'var(--color-sky)', opacity: 0.06, rotate: 8 },
  { content: '*', className: 'top-[20%] left-[5%] md:left-[8%]', size: 'text-base md:text-xl', delay: 0.5, color: 'var(--color-yellow)', opacity: 0.1 },
];
