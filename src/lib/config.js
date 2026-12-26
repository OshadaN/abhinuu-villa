// ---------- Site configuration ----------
const env = import.meta.env

export const SITE = {
  name: 'Abhinuu',
  tagline: ['Elegant.', 'Romantic.', 'Exclusive'],
  // WhatsApp number: international format, digits only (e.g. 94771234567)
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || '94770027597',
  facebookUrl: env.VITE_FACEBOOK_URL || 'https://www.facebook.com/share/1J3Lu34ACf/?mibextid=wwXIfr',
  instagramUrl: env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/abhinuu26?bqrl=MTB2aXl2Ymd6dGs5NQ==',
  tiktokUrl: env.VITE_TIKTOK_URL || 'https://www.tiktok.com/@abhinue26?_r=1&_t=ZS-9CRoZpO9WTM',
  // Developer credit link (MegaDevelops Facebook page) – replace with the real page
  developerUrl: env.VITE_MEGADEVELOPS_URL || 'https://www.facebook.com/share/1JWacZACcH/?mibextid=wwXIfr',
  email: env.VITE_CONTACT_EMAIL || 'stay.abhinue@gmail.com',
  address: env.VITE_VILLA_ADDRESS || 'Abhinuu Villa, Sri Lanka',
  // "lat,lng" or a full address. Google Maps uses the visitor's current location as the start point.
  mapsDestination: env.VITE_MAPS_DESTINATION || '7.2084,79.8358',
  mapsPlaceId: env.VITE_MAPS_PLACE_ID || 'ChIJRcC3tC5t4ToR8PcnjbJcK9I',
  mapsPlaceName: env.VITE_MAPS_PLACE_NAME || 'Abhinuu Villa',
  mapsLink: env.VITE_MAPS_LINK || 'https://maps.app.goo.gl/ske6Q7amY2FEcktSA'
}

export const DEVELOPER = { name: 'MegaDevelops' }
