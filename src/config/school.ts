export const schoolConfig = {
  name: 'Tiny Minds Pre School',
  tagline: 'Nurturing Young Minds, Shaping Bright Futures',
  phone: '8286285119',
  phoneRaw: '+918286285119',
  whatsappNumber: '918286285119',
  whatsappMessage: 'Hello, I would like to know more about admissions for my child.',
  email: 'admissions@tinyminds.edu.in',
  address: 'Chincholi Bunder Road, Malad West, Mumbai',
  googleMapsUrl: 'https://maps.google.com/?q=Chincholi+Bunder+Road,+Malad+West,+Mumbai',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.8045656158223!2d72.8354!3d19.1827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzU3LjciTiA3MsKwNTAnMDcuNCJF!5e0!3m2!1sen!2sin!4v1',
  openingHours: {
    weekdays: '9:00 AM - 2:00 PM',
    saturday: '9:00 AM - 12:00 PM',
    sunday: 'Closed',
  },
  socialLinks: {
    facebook: 'https://facebook.com/tinyminds',
    instagram: 'https://instagram.com/tinyminds',
    youtube: 'https://youtube.com/@tinyminds',
  },
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  seo: {
    title: 'Tiny Minds Pre School - Play Group, Nursery, Jr. KG & Sr. KG',
    description:
      'Tiny Minds Pre School offers a joyful, safe and creative learning environment for children since 2012. Enroll your child today in our Play Group, Nursery, Jr. KG or Sr. KG programs.',
    url: 'https://tinyminds.edu.in',
  },
} as const;

export function getWhatsAppUrl(message?: string) {
  const msg = encodeURIComponent(message || schoolConfig.whatsappMessage);
  return `https://wa.me/${schoolConfig.whatsappNumber}?text=${msg}`;
}

export function getPhoneUrl() {
  return `tel:${schoolConfig.phoneRaw}`;
}

export function getEmailUrl() {
  return `mailto:${schoolConfig.email}`;
}
