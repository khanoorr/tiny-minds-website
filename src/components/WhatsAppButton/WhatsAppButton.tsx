import { MessageCircle } from 'lucide-react';
import { schoolConfig, getWhatsAppUrl } from '../../config/school';
import { analytics } from '../../lib/analytics';

interface WhatsAppButtonProps {
  variant?: 'floating' | 'inline' | 'cta';
  label?: string;
  message?: string;
  location?: string;
  className?: string;
}

export function WhatsAppButton({
  variant = 'inline',
  label = 'WhatsApp Us',
  message,
  location = 'unknown',
  className = '',
}: WhatsAppButtonProps) {
  const url = getWhatsAppUrl(message || schoolConfig.whatsappMessage);

  const handleClick = () => {
    analytics.whatsappClick(location);
  };

  if (variant === 'floating') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`tm-action tm-whatsapp fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full px-5 py-3.5 font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl group hidden md:flex ${className}`}
        aria-label="Chat on WhatsApp"
        id="whatsapp-floating"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="text-sm">Chat with us</span>
      </a>
    );
  }

  if (variant === 'cta') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`tm-action tm-whatsapp inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-semibold transition-all duration-300 hover:scale-[1.03] hover:shadow-lg ${className}`}
        aria-label={label}
        id={`whatsapp-cta-${location}`}
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`tm-action tm-whatsapp-outline inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 font-semibold transition-all duration-300 ${className}`}
      aria-label={label}
      id={`whatsapp-${location}`}
    >
      <MessageCircle className="w-4 h-4" />
      <span className="text-sm">{label}</span>
    </a>
  );
}
