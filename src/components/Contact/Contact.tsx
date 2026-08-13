import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { SectionHeading } from '../ui/SectionHeading';
import { schoolConfig, getWhatsAppUrl, getPhoneUrl, getEmailUrl } from '../../config/school';
import { analytics } from '../../lib/analytics';

export function Contact() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="contact" className="section-padding relative" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Come Say Hello"
          subtitle="We'd love to show you around. Visit us, call us or drop us a message anytime."
        />

        <div ref={ref} className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--color-coral-light)', color: 'var(--color-coral-dark)' }}
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-0.5" style={{ color: 'var(--color-text)' }}>Address</h4>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                    {schoolConfig.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--color-sky-light)', color: 'var(--color-sky-dark)' }}
                >
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-0.5" style={{ color: 'var(--color-text)' }}>Phone</h4>
                  <a
                    href={getPhoneUrl()}
                    onClick={() => analytics.phoneClick('contact')}
                    className="text-sm underline decoration-dotted transition-colors hover:text-[var(--color-coral)]"
                    style={{ color: 'var(--color-text-light)' }}
                  >
                    {schoolConfig.phone} (Sonali)
                  </a>
                  <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>
                    Alt: <a href="tel:+918591742048" className="underline decoration-dotted transition-colors hover:text-[var(--color-coral)]">8591742048</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--color-mint-light)', color: 'var(--color-mint-dark)' }}
                >
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-0.5" style={{ color: 'var(--color-text)' }}>Email</h4>
                  <a
                    href={getEmailUrl()}
                    className="text-sm underline decoration-dotted transition-colors hover:text-[var(--color-coral)]"
                    style={{ color: 'var(--color-text-light)' }}
                  >
                    {schoolConfig.email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--color-lavender-light)', color: 'var(--color-lavender-dark)' }}
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-0.5" style={{ color: 'var(--color-text)' }}>Opening Hours</h4>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                    Mon-Fri: {schoolConfig.openingHours.weekdays}<br />
                    Sat: {schoolConfig.openingHours.saturday}<br />
                    Sun: {schoolConfig.openingHours.sunday}
                  </p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-1 gap-2 pt-4 sm:flex sm:flex-wrap sm:gap-3">
              <a
                href={getPhoneUrl()}
                onClick={() => analytics.phoneClick('contact-btn')}
                className="tm-action inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white text-center transition-all hover:scale-[1.03]"
                style={{ background: 'var(--color-brand-blue)' }}
              >
                <Phone className="w-4 h-4" />
                Call Us
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => analytics.whatsappClick('contact')}
                className="tm-action tm-whatsapp inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-center transition-all hover:scale-[1.03]"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                WhatsApp Us
              </a>
              <button
                onClick={() => {
                  analytics.bookVisitClick('contact');
                  document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="tm-action inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white text-center transition-all hover:scale-[1.03]"
                style={{ background: 'var(--color-brand-red)' }}
              >
                <ArrowRight className="w-4 h-4" />
                Book a Visit
              </button>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className="relative rounded-xl overflow-hidden shadow-lg h-[300px] sm:h-[350px] lg:h-auto min-h-[300px]"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <iframe
              src={schoolConfig.googleMapsEmbed}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="School location on Google Maps"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
