// All editable copy & media lives here. Swap placeholders for real content when the client sends it.
import slide1 from '../assets/images/hero/01.PNG'
import slide2 from '../assets/images/hero/02.webp'
import slide3 from '../assets/images/hero/03.webp'
import slide4 from '../assets/images/hero/04.webp'

import g1 from '../assets/images/gallery/01.JPG'
import g2 from '../assets/images/gallery/02.JPG'
import g3 from '../assets/images/gallery/03.JPG'
import g4 from '../assets/images/gallery/04.JPG'
import g5 from '../assets/images/gallery/05.JPG'
import g6 from '../assets/images/gallery/06.JPG'
import g7 from '../assets/images/gallery/07.PNG'
import g8 from '../assets/images/gallery/08.PNG'
import g9 from '../assets/images/gallery/09.PNG'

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
    note: 'Perfect for couples seeking a relaxing tropical getaway.',
    summary: 'A relaxed day at the villa',
    price: 'LKR 25,000',
    unit: 'PER ROOM / PER NIGHT',
    tone: { a: '#e4e6ea', b: '#9ea3ab' },
    description:
      'A romantic overnight retreat with breakfast and a poolside evening setup, leaving you free to relax and feel looked after.',
    includes: [
      '⁠1 Double Room (DBL)',
      'Living room facilities',
      'Kitchen access',
      'Parking facilities',
      '⁠Swimming pool access (shared basis)',
      'Private beach access',
      'Complimentary Wi-Fi'
    ]

  },
  {
    id: 'gold',
    name: 'Gold',
    note: 'Ideal for families and small groups looking for a comfortable villa experience.',
    summary: 'An overnight stay for families or small groups',
    price: 'LKR 55,000',
    unit: 'per night',
    tone: { a: '#f0d9a0', b: '#b88a3a' },
    description:
      'Relax in comfort with spacious rooms and private beach access',
    includes: [
      '1 Double Room (DBL)',
      '1 Triple Room (TPL)',
      '⁠Living room facilities',
      '⁠Kitchen access',
      '⁠Parking facilities',
      'Swimming pool access (shared basis)',
      'Private beach access',
      'Complimentary Wi-Fi'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum',
    note: 'Enjoy the ultimate luxury, privacy and exclusivity with your family and friends.',
    summary: 'The full celebration',
    price: 'LKR 80,000',
    unit: 'per night',
    tone: { a: '#e3dfec', b: '#7f7894' },
    description:
      'Celebrate in complete privacy with exclusive villa access, a private pool, and beachfront luxury for unforgettable gatherings.',
    includes: [
      'Exclusive access to the entire villa',
      'Living room facilities',
      'Kitchen access',
      'Parking facilities',
      'Exclusive swimming pool access',
      'Private beach access',
      'Complimentary Wi-Fi'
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
  },
  {
    name: 'Ishani Jamwal',
    stars: 5,
    text:
      'The place is beautiful and quaint! Just next to the beach, a perfect getaway location. The host is quite hospitable and catered to all our requests. Highly recommend.'
  },
  {
    name: 'Ishani Jamwal',
    stars: 5,
    text:
      'The place is beautiful and quaint! Just next to the beach, a perfect getaway location. The host is quite hospitable and catered to all our requests. Highly recommend.'
  }

]

// ---------- About ----------
export const ABOUT_PARTS = [
  { text: 'Abhinuu is a private villa by the sea, designed for stays that feel unhurried and unshared.', accent: false },
  { text: 'Wake to the sound of palms, spend the afternoon by the pool, and end the day watching the sun slip into the water.', accent: true },
  { text: 'Whether it is a honeymoon, an anniversary or a celebration with the people you love, every detail is arranged so that you can simply arrive and be present.', accent: false }
]

export const ABOUT_FACTS = ['Private pool', 'Garden lawns', 'Sea at sunset']
