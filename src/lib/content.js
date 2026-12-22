// All editable copy & media lives here. Swap placeholders for real content when the client sends it.
import slide1 from '../assets/images/hero/slide-1-pool-sunset.webp'
import slide2 from '../assets/images/hero/slide-2-bedroom.webp'
import slide3 from '../assets/images/hero/slide-3-kitchen.webp'
import slide4 from '../assets/images/hero/slide-4-dining.webp'
import g1 from '../assets/images/gallery/01-master-bedroom.webp'
import g2 from '../assets/images/gallery/02-outdoor-shower.webp'
import g3 from '../assets/images/gallery/03-bedroom-curtains.webp'
import g4 from '../assets/images/gallery/04-dining-area.webp'
import g5 from '../assets/images/gallery/05-twin-bedroom.webp'
import g6 from '../assets/images/gallery/06-pool-loungers.webp'
import g7 from '../assets/images/gallery/07-dining-artwork.webp'
import g8 from '../assets/images/gallery/08-twin-bedroom-wide.webp'
import g9 from '../assets/images/gallery/09-bedroom-corner.webp'

// ---------- Home slider (4 slides) ----------
// All four use the single sample photo for now. Replace each `src` with a real image import, e.g.
//   import pool from '../assets/images/pool.jpg'   →   { src: pool, ... }
// `from`/`to` only change the slow pan used by each slide so the sample photo doesn't look repeated.
export const SLIDES = [
  { src: slide1, alt: 'Abhinuu pool and gardens at sunset', pos: '50% 60%', from: { scale: 1.16, xPercent: -2 }, to: { scale: 1.04, xPercent: 2 }, origin: '50% 60%' },
  { src: slide2, alt: 'Twin bedroom with towel heart arrangement', pos: '50% 75%', from: { scale: 1.3, xPercent: 4 }, to: { scale: 1.12, xPercent: -1 }, origin: '50% 70%' },
  { src: slide3, alt: 'Open kitchen with heart feature and breakfast bar', pos: '40% 50%', from: { scale: 1.22, xPercent: 0 }, to: { scale: 1.06, xPercent: 3 }, origin: '40% 50%' },
  { src: slide4, alt: 'Dining hall with artwork and pendant lights', pos: '50% 50%', from: { scale: 1.12, xPercent: 3 }, to: { scale: 1.28, xPercent: -3 }, origin: '50% 50%' }
]

// ---------- Packages ----------
export const PACKAGES = [
  {
    id: 'silver',
    name: 'Silver',
    summary: 'A relaxed day at the villa',
    price: 'LKR 00,000',
    unit: 'per day',
    tone: { a: '#e4e6ea', b: '#9ea3ab' },
    description:
      'Private use of the villa, pool and gardens for the day. A simple, unhurried way to enjoy Abhinuu with the people who matter most.',
    includes: [
      'Exclusive use of the pool and gardens',
      'Welcome drinks on arrival',
      'Poolside lounge seating and towels',
      'Dedicated host for the day',
      'Parking for up to 4 vehicles'
    ]
  },
  {
    id: 'gold',
    name: 'Gold',
    summary: 'An overnight stay for two',
    price: 'LKR 00,000',
    unit: 'per night',
    tone: { a: '#f0d9a0', b: '#b88a3a' },
    description:
      'A romantic overnight retreat with breakfast and an evening set up by the pool, so you can arrive with nothing planned and leave feeling looked after.',
    includes: [
      'Overnight stay in the villa',
      'Candle-lit dinner by the pool',
      'Breakfast served at your table',
      'Fresh flowers and turn-down service',
      'Late check-out, subject to availability'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum',
    summary: 'The full celebration',
    price: 'LKR 00,000',
    unit: 'per event',
    tone: { a: '#e3dfec', b: '#7f7894' },
    description:
      'For weddings, anniversaries and milestone parties. We plan the setting, the menu and the evening with you, and look after every detail on the day.',
    includes: [
      'Full-villa exclusive use for your event',
      'Styling and decor design consultation',
      'Chef-prepared multi-course menu',
      'On-site event coordinator',
      'Sunset ceremony setup on the lawn'
    ]
  }
]

// ---------- Gallery ----------
// `src: null` renders the "Photos coming soon" placeholder. Add real images with: { src: importedImage, alt: '...' }
export const GALLERY = [
  { id: 1, src: g1, alt: 'Master bedroom with king bed and wall lights', pos: '50% 50%' },
  { id: 2, src: g2, alt: 'Open-air shower with trailing plants', pos: '50% 50%' },
  { id: 3, src: g3, alt: 'Bedroom with striped curtains and single bed', pos: '50% 50%' },
  { id: 4, src: g4, alt: 'Dining area with artwork and breakfast bar', pos: '35% 50%' },
  { id: 5, src: g5, alt: 'Twin bedroom with warm wall lights', pos: '50% 50%' },
  { id: 6, src: g6, alt: 'Pool with sun loungers under the trees', pos: '50% 50%' },
  { id: 7, src: g7, alt: 'Dining table beneath the painted artwork', pos: '22% 50%' },
  { id: 8, src: g8, alt: 'Twin bedroom with towel arrangement', pos: '50% 50%' },
  { id: 9, src: g9, alt: 'Bedroom corner with curtains and beds', pos: '50% 50%' }
]

// ---------- Reviews ----------
export const REVIEWS = [
  {
    name: 'Prajwal Patil',
    stars: 5,
    text:
      'We had an amazing experience staying here! From the moment we arrived, the owner made us feel so comfortable and welcome. The property was absolutely beautiful, with a stunning swimming pool and direct access to a private beach. The pool was spotless and maintained really well. We were their very first guests, which made our stay even more memorable. The hospitality, service, cleanliness, and overall atmosphere were beyond our expectations. Everything was taken care of, and we couldn’t have asked for a better experience. Definitely a hidden gem worth visiting! I would highly recommend this stay to anyone planning a trip to Unawatuna or Mirissa. You won’t be disappointed!'
  },
  {
    name: 'Shradss Hiremath',
    stars: 5,
    text:
      'We had an absolutely wonderful stay! The owner was incredibly welcoming and made sure we had the best experience throughout our visit. The property was beautiful, with a lovely swimming pool and a private beach. The pool was exceptionally clean and very well maintained. We were actually their very first guests, which made the experience even more special! Everything was perfect, from the hospitality to the overall ambience and service. We truly enjoyed every moment of our stay. I would highly recommend this place to anyone visiting Unawatuna or Mirissa. If you’re looking for a beautiful, peaceful stay with excellent hospitality, this is definitely the place to be!'
  },
  {
    name: 'Dhruvanthi D',
    stars: 5,
    text:
      'We had an absolutely wonderful stay at ABHINU! The hotel was beautiful, and the backyard was especially aesthetic and peaceful. The swimming pool was so much fun, and the beach is just a short walk away, making it incredibly accessible. The cleanliness was excellent, with fresh towels provided every single day and great housekeeping services. What made our stay even more special was the hospitality. Anuradha, the owner, was incredibly sweet, caring and welcoming.She made sure we were comfortable throughout our stay and genuinely made us feel at home. The entire experience was warm, pleasant and memorable. Highly recommend ABHINU to anyone looking for a lovely stay near the beach. Would definitely love to visit again!'
  },
  {
    name: 'Pallavi M Shigli',
    stars: 5,
    text:
      'We had such a wonderful stay! The property has a stunning sea view, with the beach just a beautiful sight to wake up to. The rooms were really good, clean, comfortable, and equipped with all the necessary amenities. The service was equally amazing, making our stay even more comfortable. The swimming pool and the lovely swing were definitely added highlights, making the whole experience even more special. And a special mention to the owner, who was honestly the best! So kind, welcoming, and friendly. The way he treated us with so much warmth and care made us feel truly at home. Overall, an amazing place, beautiful views, great hospitality, and memories to cherish. Highly recommended!'
  },
  {
    name: 'Trilok Sachin',
    stars: 5,
    text:
      'Lovely stay! The place is a short walk from the beach and the rooms were spotless, well furnished and had everything we needed. Anu was a warm and thoughtful host and made sure we were comfortable throughout. Would happily stay here again!'
  },
  {
    name: 'Savyasachi B',
    stars: 5,
    text:
      'The place is perfect for access to the beach and has great interiors with all amenities! Anu went the extra mile to make us feel comfortable!'
  }

]

// ---------- About ----------
export const ABOUT_PARTS = [
  { text: 'Abhinuu is a private villa by the sea, designed for stays that feel unhurried and unshared.', accent: false },
  { text: 'Wake to the sound of palms, spend the afternoon by the pool, and end the day watching the sun slip into the water.', accent: true },
  { text: 'Whether it is a honeymoon, an anniversary or a celebration with the people you love, every detail is arranged so that you can simply arrive and be present.', accent: false }
]

export const ABOUT_FACTS = ['Private pool', 'Garden lawns', 'Sea at sunset']
