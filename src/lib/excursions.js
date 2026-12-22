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
        id: 'secluded-cove',
        title: 'Secluded Cove',
        image: null,
        pos: '50% 50%',
        alt: 'A quiet cove with golden sand and palm trees',
        description:
          'A quiet curve of golden sand sheltered by swaying palms, where the water stays calm and clear. It is a lovely spot for an early swim, a slow walk at sunrise or a picnic away from the crowds. Bring a towel, some sunscreen and a sense of unhurried time, and let the gentle waves take care of the rest.',
        travel: 'Approx. 10 minutes from the villa'
      },
      {
        id: 'sunset-boat-ride',
        title: 'Sunset Boat Ride',
        image: null,
        pos: '50% 50%',
        alt: 'A small boat on the sea at sunset',
        description:
          'Glide across open water as the sky turns from gold to rose, with a gentle sea breeze and the shoreline fading behind you. Local boatmen know the best vantage points for the evening light, and many trips include a chance to spot dolphins. It is a peaceful, romantic way to end a day and a favourite with couples.',
        travel: 'Approx. 20 minutes from the villa'
      },
      {
        id: 'reef-snorkelling',
        title: 'Coral Reef Snorkelling',
        image: null,
        pos: '50% 50%',
        alt: 'Colourful fish above a coral reef',
        description:
          'Slip into warm, shallow water and drift above colourful coral gardens busy with tropical fish. Guides provide masks and fins, share tips for beginners and keep a careful eye on conditions, so even first-timers feel at ease. Early mornings usually offer the clearest water, and the reef is close enough to enjoy in a relaxed half day.',
        travel: 'Approx. 25 minutes from the villa'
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
        id: 'rainforest-walk',
        title: 'Rainforest Walk',
        image: null,
        pos: '50% 50%',
        alt: 'A shaded forest trail with tall trees',
        description:
          'Follow a shaded trail beneath towering trees, past streams, ferns and the calls of unseen birds. A local guide points out medicinal plants, butterflies and the occasional monkey along the way. The path is gentle enough for most visitors, and the cool, green air is a refreshing change from the sunny coast. Wear sturdy shoes and bring water.',
        travel: 'Approx. 45 minutes from the villa'
      },
      {
        id: 'river-safari',
        title: 'River Safari',
        image: null,
        pos: '50% 50%',
        alt: 'A boat drifting along a river lined with mangroves',
        description:
          'Drift quietly along a winding river lined with mangroves, where kingfishers, herons and monitor lizards are regular sights. The boat moves slowly so you can watch and photograph without disturbing the wildlife. Morning and late afternoon departures are the most rewarding, and the calm, glassy water makes the whole journey feel wonderfully slow and restful.',
        travel: 'Approx. 30 minutes from the villa'
      },
      {
        id: 'wetland-birdwatching',
        title: 'Wetland Birdwatching',
        image: null,
        pos: '50% 50%',
        alt: 'Birds standing in a calm wetland at dawn',
        description:
          'A tranquil network of lagoons and marshes that attracts both resident and migratory birds. Bring binoculars and a camera, and let a local guide help you spot herons, egrets, pelicans and other colourful visitors. It is best enjoyed at dawn, when the light is soft and the air is still, with a flask of tea close at hand.',
        travel: 'Approx. 35 minutes from the villa'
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
        id: 'ancient-temple',
        title: 'Ancient Temple Visit',
        image: null,
        pos: '50% 50%',
        alt: 'A historic temple courtyard shaded by old trees',
        description:
          'A serene temple with centuries of history, painted murals and a peaceful courtyard shaded by old trees. Visitors can watch daily rituals, light a lamp and learn about the stories behind the carvings from a friendly local guide. Please dress modestly with shoulders and knees covered, and remove your shoes before entering the inner shrine.',
        travel: 'Approx. 20 minutes from the villa'
      },
      {
        id: 'heritage-fort',
        title: 'Heritage Fort',
        image: null,
        pos: '50% 50%',
        alt: 'Old fort walls overlooking the sea',
        description:
          'Walk the weathered ramparts of a historic fort overlooking the sea, and step back into centuries of trade, conquest and coastal life. Cobbled lanes inside the walls lead to small museums, galleries and cafés worth lingering in. Late afternoon is ideal, when the stone glows in warm light and the sea wind makes the walk comfortable.',
        travel: 'Approx. 40 minutes from the villa'
      },
      {
        id: 'village-market',
        title: 'Village Market',
        image: null,
        pos: '50% 50%',
        alt: 'A colourful local market with fruit and spices',
        description:
          'A lively morning market full of fresh fruit, spices, fish and handmade crafts. Wander the stalls with a local host, taste seasonal produce and pick up small souvenirs directly from the makers. It is a colourful glimpse of everyday life nearby, and a good place to gather ingredients if you plan to cook a special meal at the villa.',
        travel: 'Approx. 15 minutes from the villa'
      }
    ]
  }
]
