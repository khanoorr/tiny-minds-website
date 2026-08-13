import { MessageCircle, FileText } from 'lucide-react';
import { getWhatsAppUrl } from '../../config/school';
import { analytics } from '../../lib/analytics';

export function MobileBottomBar() {
  const handleWhatsApp = () => {
    analytics.whatsappClick('mobile-bottom-bar');
  };

  const handleEnquire = () => {
    analytics.bookVisitClick('mobile-bottom-bar');
    const form = document.getElementById('enquiry-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsApp}
        className="tm-action tm-mobile-action tm-whatsapp flex items-center justify-center px-2 py-2 font-semibold text-xs min-[380px]:text-sm text-center"
        id="mobile-whatsapp"
      >
        <MessageCircle className="h-4 w-4 fill-white shrink-0" />
        WhatsApp Us
      </a>
      <button
        onClick={handleEnquire}
        className="tm-action tm-mobile-action flex items-center justify-center px-2 py-2 font-semibold text-xs min-[380px]:text-sm text-center"
        style={{ background: 'var(--color-brand-red)', color: 'white' }}
        id="mobile-enquire"
      >
        <FileText className="h-4 w-4 shrink-0" />
        Enquire Now
      </button>
    </div>
  );
}
