type AnalyticsEvent = {
  action: string;
  category: string;
  label?: string;
  value?: number;
};

export const analyticsConfig = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
} as const;

export function trackEvent({ action, category, label, value }: AnalyticsEvent): void {
  try {
    // Google Analytics 4
    if (analyticsConfig.ga4Id && typeof window !== 'undefined' && 'gtag' in window) {
      (window as any).gtag('event', action, {
        event_category: category,
        event_label: label,
        value,
      });
    }

    // Google Tag Manager dataLayer
    if (analyticsConfig.gtmId && typeof window !== 'undefined') {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({
        event: action,
        eventCategory: category,
        eventLabel: label,
        eventValue: value,
      });
    }

    // Console in development
    if (import.meta.env.DEV) {
      console.log('[Analytics]', { action, category, label, value });
    }
  } catch {
    // Never let analytics break the app
  }
}

// Pre-defined event helpers
export const analytics = {
  whatsappClick: (location: string) =>
    trackEvent({ action: 'whatsapp_click', category: 'conversion', label: location }),
  phoneClick: (location: string) =>
    trackEvent({ action: 'phone_click', category: 'conversion', label: location }),
  formStarted: () =>
    trackEvent({ action: 'form_started', category: 'conversion' }),
  formSubmitted: () =>
    trackEvent({ action: 'form_submitted', category: 'conversion' }),
  bookVisitClick: (location: string) =>
    trackEvent({ action: 'book_visit_click', category: 'conversion', label: location }),
  programEnquiry: (program: string) =>
    trackEvent({ action: 'program_enquiry', category: 'conversion', label: program }),
};
