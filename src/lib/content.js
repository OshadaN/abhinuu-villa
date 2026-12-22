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
    name: 'Sophie & Daniel M.',
    stars: 5,
    text:
      'We chose Abhinuu for our fifth anniversary and it exceeded everything we had imagined. From the moment we arrived, the villa felt calm, private and beautifully cared for. The pool at sunset was the highlight of our trip, with the palms glowing gold and not another soul in sight. The team arranged a candle-lit dinner on the lawn without us having to ask twice, and every small detail, from the flowers to the music, was thoughtful. Breakfast arrived exactly when we wanted it. We slept better than we have in years and left feeling genuinely refreshed. It is rare to find a place that is both elegant and warm. We are already planning to return next year, and we would recommend it to any couple.'
  },
  {
    name: 'Nadeesha P.',
    stars: 5,
    text:
      'I organised my sister’s engagement party at Abhinuu and I could not have asked for a better setting. The gardens looked stunning in the afternoon light, and the staff handled the setup, the catering and the little last-minute changes with total calm. Our guests kept asking who had designed the space, because everything felt so considered and so relaxed at the same time. The pool area was perfect for photographs, and the evening breeze made the whole night feel effortless. Communication before the event was quick and clear, which made planning much easier from overseas. Thank you to everyone who looked after us. Our family will remember this celebration for a very long time, and I already know where the next one will be held.'
  },
  {
    name: 'Rohan K.',
    stars: 5,
    text:
      'Three generations of our family stayed for a long weekend and everyone found something to love. The children spent hours in the pool, my parents enjoyed the shaded seating under the trees, and my wife and I finally had time to simply sit and talk without watching the clock. The villa is spotless, spacious and quietly luxurious, never showy. The hosts were helpful without ever being intrusive, and they remembered our preferences from the first morning. Meals were fresh and generous, and the sea air made every day feel slower in the best way. It felt less like a rental and more like a private home that someone had prepared just for us. We will be back, and we are already telling our friends.'
  },
  {
    name: 'Isabelle T.',
    stars: 5,
    text:
      'We held a small wedding ceremony on the lawn at sunset and it was everything we hoped for. The team listened carefully to what we wanted, offered gentle suggestions, and then quietly made it all happen. On the day, the light over the water was unreal, the setup was elegant without being overdone, and our guests were looked after from start to finish. We never once had to worry about logistics, which meant we could be fully present for each other. The photographs are beautiful, but what stays with us is the feeling of the place: peaceful, romantic and completely ours for the day. Abhinuu is truly special, and we thank everyone who made our wedding so memorable for us all.'
  }
]

// ---------- About ----------
export const ABOUT_PARTS = [
  { text: 'Abhinuu is a private villa by the sea, designed for stays that feel unhurried and unshared.', accent: false },
  { text: 'Wake to the sound of palms, spend the afternoon by the pool, and end the day watching the sun slip into the water.', accent: true },
  { text: 'Whether it is a honeymoon, an anniversary or a celebration with the people you love, every detail is arranged so that you can simply arrive and be present.', accent: false }
]

export const ABOUT_FACTS = ['Private pool', 'Garden lawns', 'Sea at sunset']
