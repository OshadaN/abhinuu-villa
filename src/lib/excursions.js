import thalpeImg from '../assets/images/excursions/img 0.webp'
import wijayaImg from '../assets/images/excursions/img 13.webp'
import jungleImg from '../assets/images/excursions/img 14.webp'
import koggalaImg from '../assets/images/excursions/img 2.webp'
import turleImg from '../assets/images/excursions/img 4.webp'
import stiltImg from '../assets/images/excursions/img 5.webp'
import fortImg from '../assets/images/excursions/img 6.webp'
import martinImg from '../assets/images/excursions/img 7.webp'
import teaImg from '../assets/images/excursions/img 8.webp'
import ropeImg from '../assets/images/excursions/img 12.webp'
import surfImg from '../assets/images/excursions/img 10.webp'
import whaleImg from '../assets/images/excursions/img 11.webp'

export const EXCURSIONS_INTRO = {
  title: 'Excursions Around Villa Abhinuu',
  text: 'From quiet coves to ancient temples, the best of the coast and countryside is within easy reach. Select any experience to learn more.'
}

export const EXCURSIONS = [
  {
    id: 'beaches',
    title: 'Beaches & Ocean Experiences',
    blurb: 'Warm water, soft sand and golden light.',
    tone: { a: '#2f7c86', b: '#12404a' }, // placeholder colours only
    items: [
      {
        id: 'Thalpe Rock Pool',
        title: 'Thalpe Nature Rock Pool',
        image: thalpeImg,
        pos: '50% 50%',
        alt: 'A quiet cove with golden sand and palm trees',
        description:
          'Discover the breathtaking beauty of Thalpe Nature Rock Pools, a unique coastal attraction in southern Sri Lanka. Surrounded by stunning rock formations and crystal-clear ocean waters, these natural pools offer a peaceful tropical escape. Enjoy spectacular seaside views, capture unforgettable photographs, and experience the charm of Sri Lanka’s beautiful southern coastline.',
        travel: 'Approx. 05 minutes from the villa'
      },
      {
        id: 'Wijaya Beach',
        title: 'Wijaya Beach',
        image: wijayaImg,
        pos: '50% 50%',
        alt: 'A beautiful beach with clear water and golden sand',
        description:
          'Discover Wijaya Beach, a beautiful coastal escape near Galle, Sri Lanka. Enjoy golden sands, turquoise waters, swaying palm trees, and a relaxing tropical atmosphere. Perfect for swimming, sunbathing, and stunning ocean views, with occasional sea turtle sightings. Visit Wijaya Beach and experience unforgettable moments along Sri Lanka’s southern coast.',
        travel: 'Approx. 10 minutes from the villa'
      },
      {
        id: 'Jungle Beach',
        title: 'Jungle Beach',
        image: jungleImg,
        pos: '50% 50%',
        alt: 'A beautiful beach with clear water and golden sand',
        description:
          'Discover Jungle Beach in Unawatuna, a hidden tropical paradise surrounded by lush greenery and crystal-clear waters. Enjoy peaceful surroundings, golden sands, snorkelling, and breathtaking coastal views. Perfect for relaxation and adventure, this beautiful beach offers an unforgettable escape into Sri Lanka’s natural beauty.',
        travel: 'Approx. 20 minutes from the villa'
      }
    ]
  },
  {
    id: 'nature',
    title: 'Nature & Wildlife Experiences',
    blurb: 'Rainforest trails, rivers and birdsong.',
    tone: { a: '#4d7a45', b: '#1d3a21' },
    items: [
      {
        id: 'Koggala Lake Boat Safari',
        title: 'Koggala Lake Boat Safari',
        image: koggalaImg,
        pos: '50% 50%',
        alt: 'A serene lake surrounded by lush vegetation',
        description:
          'Experience the beauty of Koggala Lake with an unforgettable boat safari. Explore lush mangrove forests, charming islands, and diverse wildlife while enjoying peaceful waters and stunning natural scenery. Discover Sri Lanka’s rich biodiversity and local culture. Book your boat safari and create lasting memories in nature.',
        travel: 'Approx. 10 minutes from the villa'
      },
      {
        id: 'Sea Turtle Conservation Centre',
        title: 'Sea Turtle Conservation Centre',
        image: turleImg,
        pos: '50% 50%',
        alt: 'A conservation center dedicated to protecting sea turtles',
        description:
          'Visit the Sea Turtle Conservation Centre in Habaraduwa and discover the importance of protecting marine life. Learn about sea turtle conservation, rehabilitation, and the challenges these beautiful creatures face. Enjoy an educational experience while supporting awareness and protection of Sri Lanka’s precious marine wildlife.',
        travel: 'Approx. 10 minutes from the villa'
      },
      {
        id: 'Traditional Stilt Fishing',
        title: 'Traditional Stilt Fishing',
        image: stiltImg,
        pos: '50% 50%',
        alt: 'A local fisher standing on stilts in a calm lagoon',
        description:
          'Experience traditional stilt fishing (Ritipanna), a unique fishing practice along Sri Lanka’s southern coast. Watch local fishermen balance on wooden poles above the ocean, showcasing a fascinating cultural tradition. Visit and capture this iconic glimpse of Sri Lankan heritage and coastal life.',
        travel: 'Approx. 10 minutes from the villa'
      }
    ]
  },
  {
    id: 'culture',
    title: 'Culture & Sightseeing',
    blurb: 'Temples, forts and lively local markets.',
    tone: { a: '#a8743a', b: '#4a2c12' },
    items: [
      {
        id: 'Galle Dutch Fort',
        title: 'Galle Dutch Fort',
        image: fortImg,
        pos: '50% 50%',
        alt: 'A historic fort with Dutch architecture',
        description:
          'Explore Galle Dutch Fort, a UNESCO World Heritage Site filled with cobblestone streets, colonial architecture, and ocean views. Walk along its historic ramparts, browse charming cafés and shops, and watch the sunset over the Indian Ocean. Visit Galle Fort and step into Sri Lanka’s rich coastal history.',
        travel: 'Approx. 30 minutes from the villa'
      },
      {
        id: 'Martin Wickramasinghe Folk Museum',
        title: 'Martin Wickramasinghe Folk Museum',
        image: martinImg,
        pos: '50% 50%',
        alt: 'A traditional folk museum with cultural artifacts',
        description:
          'Discover Sri Lanka’s rural heritage at the Martin Wickramasinghe Folk Museum. Explore traditional tools, household objects, and crafts that offer a glimpse into everyday life in the past. Visit the museum in Koggala and step into the cultural world that inspired one of Sri Lanka’s most celebrated writers.',
        travel: 'Approx. 10 minutes from the villa'
      },
      {
        id: 'Handunugoda Tea Estate',
        title: 'Handunugoda Tea Estate',
        image: teaImg,
        pos: '50% 50%',
        alt: 'A scenic tea estate with rolling hills and traditional buildings',
        description:
          'Visit Handunugoda Tea Estate near Galle and explore lush tea gardens, scenic countryside, and traditional tea production. Discover the estate’s famous white tea and enjoy a tasting experience. A perfect stop for tea lovers and nature enthusiasts, this estate offers a refreshing glimpse into Sri Lanka’s celebrated tea heritage.',
        travel: 'Approx. 25 minutes from the villa'
      }
    ]
  },
    {
    id: 'adventure',
    title: 'Adventure & Activities',
    blurb: 'Active days for thrill-seekers and families.',
    tone: { a: '#c0623f', b: '#53200f' },
    items: [
      {
        id: 'Ocean Rope Swing',
        title: 'Ocean Rope Swing',
        image: ropeImg,
        pos: '50% 50%',
        alt: 'A person swinging on a rope over the ocean',
        description:
          'Enjoy a playful seaside escape at the Ocean Rope Swing in Thalpe. Swing above the shore, take in sweeping Indian Ocean views, and capture memorable tropical photos. Visit this scenic coastal spot for a little adventure and a beautiful break by the sea.',
        travel: 'Approx. 05 minutes from the villa'
      },
      {
        id: 'Surfing in Ahangama',
        title: 'Surfing in Ahangama',
        image: surfImg,
        pos: '50% 50%',
        alt: 'A surfer riding a gentle wave',
        description:
          'Catch the waves in Ahangama, a popular surfing destination on Sri Lanka’s southern coast. With scenic beaches and surf breaks for different skill levels, it’s a great spot to learn or ride the waves. Visit Ahangama for an unforgettable day of surfing and tropical coastal views.',
        travel: 'Approx. 15 minutes from the villa'
      },
      {
        id: 'Whale Watching in Mirissa',
        title: 'Whale Watching in Mirissa',
        image: whaleImg,
        pos: '50% 50%',
        alt: 'A whale breaching in the ocean',
        description:
          'Experience an unforgettable whale-watching adventure in Mirissa, one of Sri Lanka’s best-known marine wildlife destinations. Enjoy a scenic ocean journey with opportunities to spot blue whales, dolphins, and other marine life. Visit Mirissa and discover the wonders of the Indian Ocean while creating lasting memories.',
        travel: 'Approx. 45 minutes from the villa'
      }
    ]
  }
]
