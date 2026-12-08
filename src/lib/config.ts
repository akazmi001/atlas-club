/**
 * Atlas Club — Central Configuration
 * Update this file with real business information before launch.
 */

export const siteConfig = {
  name: "Atlas Club",
  tagline: "Where Extraordinary Celebrations Begin.",
  description:
    "Atlas Club is Meerut's premier wedding and events destination — an extraordinary setting for weddings, receptions, engagements, birthdays, and corporate celebrations.",
  url: "https://www.atlasclubmeerut.com", // Update with actual domain
  locale: "en_IN",

  // Location
  address: {
    street: "Bijli Bamba Bypass",
    city: "Meerut",
    state: "Uttar Pradesh",
    pincode: "250002",
    country: "India",
    full: "Bijli Bamba Bypass, Meerut, Uttar Pradesh 250002, India",
  },

  coordinates: {
    lat: 28.9250622,
    lng: 77.704895,
  },

  // Contact — update with real details before launch
  contact: {
    phone: null, // e.g. "+91-XXXXXXXXXX"
    email: null, // e.g. "enquiries@atlasclubmeerut.com"
    whatsapp: null, // e.g. "919XXXXXXXXX" (country code + number, no +)
  },

  // Social media — update with real handles before launch
  social: {
    instagram: null, // e.g. "https://instagram.com/atlasclubmeerut"
    facebook: null, // e.g. "https://facebook.com/atlasclubmeerut"
    youtube: null,
  },

  // Google Maps
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=28.9250622%2C77.704895",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.56!2d77.704895!3d28.9250622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDU1JzMwLjIiTiA3N8KwNDInMTcuNiJF!5e0!3m2!1sen!2sin!4v1234567890",
};

/** Build the WhatsApp enquiry URL */
export function getWhatsAppUrl(message?: string): string | null {
  if (!siteConfig.contact.whatsapp) return null;
  const text = encodeURIComponent(
    message || "Hello! I'm interested in booking Atlas Club for my event."
  );
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${text}`;
}
