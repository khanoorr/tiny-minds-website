import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, ArrowLeft, MessageCircle } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { schoolConfig, getWhatsAppUrl } from '../../config/school';
import { analytics } from '../../lib/analytics';

const phoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

const enquirySchema = z.object({
  parentName: z.string().min(2, 'Please enter your name.'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit mobile number.'),
  email: z.string().email('Please enter a valid email address.').or(z.literal('')).optional(),
  childName: z.string().min(2, 'Please enter your child\'s name.'),
  childAge: z.string().min(1, 'Please select your child\'s age.'),
  program: z.string().min(1, 'Please select a program.'),
  visitDate: z.string().optional(),
  message: z.string().optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'missing-config';

export function EnquiryForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [hasStartedFilling, setHasStartedFilling] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      parentName: '',
      phone: '',
      email: '',
      childName: '',
      childAge: '',
      program: '',
      visitDate: '',
      message: '',
    },
  });

  const handleFocus = () => {
    if (!hasStartedFilling) {
      setHasStartedFilling(true);
      analytics.formStarted();
    }
  };

  const onSubmit = async (data: EnquiryFormData) => {
    setStatus('submitting');

    try {
      if (!schoolConfig.web3formsKey) {
        setStatus('missing-config');
        return;
      }

      const payload = {
        access_key: schoolConfig.web3formsKey,
        subject: `New School Enquiry - ${data.parentName}`,
        from_name: data.parentName,
        'Parent Name': data.parentName,
        'Phone': data.phone,
        'Email': data.email || 'Not provided',
        'Child Name': data.childName,
        'Child Age': data.childAge,
        'Interested Program': data.program,
        'Preferred Visit Date': data.visitDate || 'Not specified',
        'Message': data.message || 'No message',
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        analytics.formSubmitted();
        reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (error?: string) =>
    `w-full min-h-12 px-4 py-3 rounded-lg border-2 text-sm transition-all duration-300 outline-none ${
      error
        ? 'border-red-300 focus:border-red-400 bg-red-50/50'
        : 'border-gray-200 focus:border-[var(--color-coral)] bg-white'
    }`;

  const labelClass = 'block text-sm font-medium mb-1.5 text-[var(--color-text)]';

  if (status === 'success') {
    return (
      <section id="enquiry-form" className="section-padding" style={{ background: 'var(--color-warm-white)' }}>
        <motion.div
          className="max-w-lg mx-auto text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'var(--color-mint-light)' }}
          >
            <CheckCircle className="w-10 h-10" style={{ color: 'var(--color-mint-dark)' }} />
          </div>
          <h3
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Thank You!
          </h3>
          <p className="text-sm sm:text-base mb-8" style={{ color: 'var(--color-text-light)' }}>
            Your enquiry has been received. Our school team will contact you shortly.
          </p>
          <div className="mx-auto grid max-w-sm grid-cols-1 gap-2 sm:max-w-none sm:grid-cols-[auto_auto] sm:justify-center sm:gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="tm-action tm-whatsapp inline-flex min-h-12 items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full font-semibold text-sm sm:text-base text-center transition-all hover:scale-[1.03]"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">Chat with us on WhatsApp</span>
            </a>
            <button
              onClick={() => setStatus('idle')}
              className="tm-action inline-flex min-h-12 items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full border-2 font-semibold text-sm sm:text-base text-center transition-all hover:bg-gray-50"
              style={{ borderColor: 'var(--color-cream-dark)', color: 'var(--color-text-light)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="enquiry-form" className="section-padding" style={{ background: 'var(--color-warm-white)' }}>
      <div className="max-w-2xl mx-auto">
        <SectionHeading
          title="Enquire Now"
          subtitle="Fill in your details and we'll get back to you within 24 hours."
        />

        <AnimatePresence>
          {(status === 'error' || status === 'missing-config') && (
            <motion.div
              className="flex items-start gap-3 p-4 rounded-lg mb-6 border"
              style={{ background: 'var(--color-coral-light)', borderColor: 'var(--color-coral)' }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--color-coral-dark)' }} />
              <p className="text-sm" style={{ color: 'var(--color-coral-dark)' }}>
                {status === 'missing-config'
                  ? 'The enquiry form is not configured yet. Please contact us directly on WhatsApp.'
                  : 'Something went wrong. Please try again or contact us directly on WhatsApp.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          {/* Row: Parent Name + Phone */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-5">
            <div>
              <label htmlFor="parentName" className={labelClass}>
                Parent Name <span className="text-red-400">*</span>
              </label>
              <input
                id="parentName"
                {...register('parentName')}
                onFocus={handleFocus}
                className={inputClass(errors.parentName?.message)}
                placeholder="Your full name"
              />
              {errors.parentName && (
                <p className="text-xs text-red-400 mt-1">{errors.parentName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number <span className="text-red-400">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                {...register('phone')}
                onFocus={handleFocus}
                className={inputClass(errors.phone?.message)}
                placeholder="+91 98765 43210"
              />
              {errors.phone && (
                <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              onFocus={handleFocus}
              className={inputClass(errors.email?.message)}
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Row: Child Name + Age */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-5">
            <div>
              <label htmlFor="childName" className={labelClass}>
                Child's Name <span className="text-red-400">*</span>
              </label>
              <input
                id="childName"
                {...register('childName')}
                onFocus={handleFocus}
                className={inputClass(errors.childName?.message)}
                placeholder="Your child's name"
              />
              {errors.childName && (
                <p className="text-xs text-red-400 mt-1">{errors.childName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="childAge" className={labelClass}>
                Child's Age <span className="text-red-400">*</span>
              </label>
              <select
                id="childAge"
                {...register('childAge')}
                onFocus={handleFocus}
                className={inputClass(errors.childAge?.message)}
              >
                <option value="">Select age</option>
                <option value="Below 2">Below 2 years</option>
                <option value="2-3 years">2-3 years</option>
                <option value="3-4 years">3-4 years</option>
                <option value="4-5 years">4-5 years</option>
                <option value="5+ years">5+ years</option>
              </select>
              {errors.childAge && (
                <p className="text-xs text-red-400 mt-1">{errors.childAge.message}</p>
              )}
            </div>
          </div>

          {/* Row: Program + Visit Date */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-5">
            <div>
              <label htmlFor="program" className={labelClass}>
                Interested Program <span className="text-red-400">*</span>
              </label>
              <select
                id="program"
                {...register('program')}
                onFocus={handleFocus}
                className={inputClass(errors.program?.message)}
              >
                <option value="">Select program</option>
                <option value="Play Group">Play Group (Age 1.5-2.5)</option>
                <option value="Nursery">Nursery (Age 2.5-3.5)</option>
                <option value="Jr. KG">Jr. KG (Age 3.5-4.5)</option>
                <option value="Sr. KG">Sr. KG (Age 4.5-5.5)</option>
                <option value="General Enquiry">General Enquiry</option>
              </select>
              {errors.program && (
                <p className="text-xs text-red-400 mt-1">{errors.program.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="visitDate" className={labelClass}>
                Preferred Visit Date
              </label>
              <input
                id="visitDate"
                type="date"
                {...register('visitDate')}
                onFocus={handleFocus}
                className={inputClass()}
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelClass}>
              Message
            </label>
            <textarea
              id="message"
              rows={3}
              {...register('message')}
              onFocus={handleFocus}
              className={inputClass()}
              placeholder="Any questions or specific requirements..."
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full flex min-h-[3.25rem] items-center justify-center gap-2 px-6 py-4 rounded-lg text-white font-semibold text-base transition-all duration-300 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ background: 'var(--color-coral)' }}
            id="enquiry-submit"
          >
            {status === 'submitting' ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Enquiry
              </>
            )}
          </button>

          <p className="text-xs text-center" style={{ color: 'var(--color-text-muted)' }}>
            Your information is safe with us. We'll only use it to respond to your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
}
