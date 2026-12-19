const bcrypt = require('bcryptjs');
const { pool, testConnection } = require('../config/db');
const initDatabase = require('./init');

const DESTINATIONS = [
  {
    name: 'Bali, Indonesia',
    slug: 'bali-indonesia',
    country: 'Indonesia',
    region: 'Southeast Asia',
    short_description: 'Emerald rice terraces, sacred cliffside temples, and serene oceanfront sanctuaries.',
    description:
      'Bali blends spiritual serenity with tropical luxury. From mist-covered volcanic peaks and Ubud jungle retreats to Seminyak beach clubs and private infinity villas overlooking the Indian Ocean, the Island of the Gods offers an unforgettable sanctuary for every traveler.',
    image_url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'April to October',
    currency: 'Indonesian Rupiah (IDR)',
    language: 'Indonesian & Balinese',
    climate: 'Tropical Warm (26°C - 31°C)',
    highlights_json: [
      'Tegalalang Rice Terraces at sunrise',
      'Uluwatu Cliff Temple & Kecak fire dance',
      'Private yacht charter to Nusa Penida',
      'Holistic wellness & Balinese spa rituals',
    ],
    is_featured: 1,
  },
  {
    name: 'Paris, France',
    slug: 'paris-france',
    country: 'France',
    region: 'Western Europe',
    short_description: 'Timeless boulevards, Michelin-starred gastronomy, and iconic architectural elegance.',
    description:
      'Known forever as the City of Light, Paris enchants with candlelit Seine river cruises, world-renowned art inside the Louvre and Musée d’Orsay, haute couture avenues, and charming Montmartre cafés where every corner tells a story.',
    image_url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'April to June & September to October',
    currency: 'Euro (EUR)',
    language: 'French',
    climate: 'Temperate European (12°C - 24°C)',
    highlights_json: [
      'Private after-hours Louvre art tour',
      'Champagne dinner cruise on the Seine',
      'Palace of Versailles royal gardens',
      'Artisan patisserie tasting in Le Marais',
    ],
    is_featured: 1,
  },
  {
    name: 'Switzerland',
    slug: 'switzerland',
    country: 'Switzerland',
    region: 'Central Europe',
    short_description: 'Snow-crowned Alpine peaks, panoramic glacier trains, and crystal-clear glacial lakes.',
    description:
      'Switzerland is an alpine masterpiece of precision and natural grandeur. Glide aboard the Glacier Express past dramatic gorges, stay in storybook chalets in Zermatt beneath the Matterhorn, and cruise Lake Lucerne surrounded by towering summits.',
    image_url: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'June to September & December to March',
    currency: 'Swiss Franc (CHF)',
    language: 'German, French, Italian',
    climate: 'Alpine Crisp (-2°C - 22°C)',
    highlights_json: [
      'Jungfraujoch — Top of Europe cogwheel journey',
      'Glacier Express Excellence Class panoramic rail',
      'Zermatt & Matterhorn sunrise viewpoint',
      'Lake Geneva & Chillon Castle excursion',
    ],
    is_featured: 1,
  },
  {
    name: 'Dubai, UAE',
    slug: 'dubai-uae',
    country: 'United Arab Emirates',
    region: 'Middle East',
    short_description: 'Futuristic skylines, golden desert dunes, and ultra-luxury Arabian hospitality.',
    description:
      'Rising gracefully between turquoise waters and sweeping Arabian dunes, Dubai redefines modern luxury. Experience private desert safaris under starlit skies, Michelin dining overlooking the Burj Khalifa, and yacht voyages along Palm Jumeirah.',
    image_url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'November to March',
    currency: 'UAE Dirham (AED)',
    language: 'Arabic & English',
    climate: 'Subtropical Desert (20°C - 38°C)',
    highlights_json: [
      'VIP Burj Khalifa At The Top SKY Lounge',
      'Private vintage Land Rover desert safari',
      'Dubai Marina sunset superyacht cruise',
      'Al Fahidi Historic District & Gold Souk',
    ],
    is_featured: 1,
  },
  {
    name: 'Maldives',
    slug: 'maldives',
    country: 'Maldives',
    region: 'Indian Ocean',
    short_description: 'Overwater turquoise sanctuaries, coral reefs, and barefoot island seclusion.',
    description:
      'Scattered like pearls across the Indian Ocean, the Maldives is the pinnacle of island escapism. Wake up in private overwater villas, snorkel alongside manta rays in crystalline lagoons, and dine by candlelight on secluded sandbanks.',
    image_url: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'November to April',
    currency: 'Maldivian Rufiyaa (MVR) / USD',
    language: 'Dhivehi & English',
    climate: 'Tropical Island (27°C - 31°C)',
    highlights_json: [
      'Seaplane arrival over coral atolls',
      'Private overwater villa with infinity pool',
      'Sunset dolphin cruise & reef snorkeling',
      'Underwater fine-dining experience',
    ],
    is_featured: 1,
  },
  {
    name: 'Kashmir, India',
    slug: 'kashmir-india',
    country: 'India',
    region: 'South Asia',
    short_description: 'Mirror-like Dal Lake, saffron meadows, and snow-draped Himalayan valleys.',
    description:
      'Celebrated for centuries as Paradise on Earth, Kashmir captivates with hand-carved cedar houseboats gliding across Dal Lake, pine-scented meadows in Gulmarg and Pahalgam, Mughal gardens, and warm Kashmiri hospitality.',
    image_url: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'March to October & December to February',
    currency: 'Indian Rupee (INR)',
    language: 'Kashmiri, Urdu, Hindi, English',
    climate: 'Himalayan Temperate (4°C - 26°C)',
    highlights_json: [
      'Shikara ride at dawn on Dal Lake',
      'Gulmarg Gondola ride to Apharwat Peak',
      'Pahalgam Betaab Valley & Lidder River',
      'Authentic Kashmiri Wazwan culinary feast',
    ],
    is_featured: 1,
  },
  {
    name: 'Santorini, Greece',
    slug: 'santorini-greece',
    country: 'Greece',
    region: 'Mediterranean',
    short_description: 'Whitewashed cliffside villages, volcanic caldera views, and golden Aegean sunsets.',
    description:
      'Perched high above a submerged volcanic caldera, Santorini pairs Cycladic minimalism with dramatic sea vistas. Wander cobbled lanes in Oia, savor volcanic-terroir Assyrtiko wines, and sail across the deep blue Aegean.',
    image_url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'May to October',
    currency: 'Euro (EUR)',
    language: 'Greek',
    climate: 'Mediterranean Sunny (18°C - 29°C)',
    highlights_json: [
      'Oia sunset overlooking the caldera',
      'Catamaran cruise to Red & White Beaches',
      'Boutique cliffside wine tasting',
      'Ancient Akrotiri archaeological ruins',
    ],
    is_featured: 0,
  },
  {
    name: 'Kyoto, Japan',
    slug: 'kyoto-japan',
    country: 'Japan',
    region: 'East Asia',
    short_description: 'Ancient cedar shrines, bamboo groves, and refined kaiseki cultural heritage.',
    description:
      'Japan’s imperial capital preserves centuries of serene artistry. Walk beneath vermilion torii gates at Fushimi Inari, experience a private tea ceremony in Gion, and stroll beside moss gardens in Arashiyama.',
    image_url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1000&q=80',
    ],
    best_time_to_visit: 'March to May & October to November',
    currency: 'Japanese Yen (JPY)',
    language: 'Japanese',
    climate: 'Four-Season Temperate (8°C - 27°C)',
    highlights_json: [
      'Arashiyama Bamboo Grove at first light',
      'Private Geisha district cultural walk in Gion',
      'Kinkaku-ji Golden Pavilion & Zen gardens',
      'Multi-course traditional Kaiseki dinner',
    ],
    is_featured: 0,
  },
];

const TOURS = [
  {
    destinationSlug: 'bali-indonesia',
    title: 'Ubud Jungle Sanctuary & Nusa Penida Retreat',
    slug: 'ubud-jungle-sanctuary-nusa-penida-retreat',
    category: 'Honeymoon Packages',
    duration_days: 7,
    duration_label: '7 Days / 6 Nights',
    price_per_person: 1890.00,
    discount_price: 1650.00,
    max_group_size: 8,
    difficulty: 'Easy',
    rating_avg: 4.92,
    reviews_count: 2,
    short_description: 'Private infinity pool villas in Ubud, floating breakfasts, sacred water temples, and a private yacht day to Nusa Penida.',
    overview:
      'Designed for couples and discerning explorers, this 7-day Bali itinerary balances lush rainforest wellness in Ubud with cliffside ocean vistas in Uluwatu and a private chartered boat across Nusa Penida.',
    itinerary_json: [
      { day: 1, title: 'Arrival & Ubud Rainforest Villa Check-in', details: 'VIP airport fast-track, private transfer to your Ubud pool villa, and welcome Balinese flower bath.' },
      { day: 2, title: 'Tegalalang Terraces & Sacred Tirta Empul', details: 'Sunrise walk through emerald rice terraces followed by a guided purification ritual.' },
      { day: 3, title: 'Ayung River Rafting & Holistic Spa', details: 'Morning gentle adventure through jungle canyons and afternoon 90-minute royal spa ritual.' },
      { day: 4, title: 'Private Catamaran to Nusa Penida', details: 'Snorkel with manta rays at Crystal Bay and marvel at Kelingking Cliff.' },
      { day: 5, title: 'Transfer to Uluwatu Cliffside Resort', details: 'Scenic coastal drive, sunset Kecak dance at Uluwatu Temple, and oceanfront dinner.' },
      { day: 6, title: 'Leisure & Beach Club Cabana', details: 'Full day at leisure with reserved VIP oceanfront daybeds in Seminyak.' },
      { day: 7, title: 'Departure', details: 'Breakfast overlooking the ocean and private chauffeur transfer to Ngurah Rai Airport.' },
    ],
    inclusions_json: [
      '6 nights in 5-star boutique resorts & private pool villas',
      'Daily gourmet breakfast & 3 curated romantic dinners',
      'Private English-speaking guide and luxury SUV transfers',
      'Private yacht charter to Nusa Penida with snorkel gear',
      'All temple entrance fees and cultural performances',
    ],
    exclusions_json: [
      'International flights & travel insurance',
      'Personal shopping and alcoholic beverages',
      'Visa-on-arrival fees if applicable',
    ],
    image_url: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 1,
  },
  {
    destinationSlug: 'switzerland',
    title: 'Swiss Alps Glacier Express & Zermatt Panorama',
    slug: 'swiss-alps-glacier-express-zermatt-panorama',
    category: 'Adventure Tours',
    duration_days: 8,
    duration_label: '8 Days / 7 Nights',
    price_per_person: 3250.00,
    discount_price: 2990.00,
    max_group_size: 12,
    difficulty: 'Moderate',
    rating_avg: 4.95,
    reviews_count: 2,
    short_description: 'First-class panoramic rail across the Swiss Alps, Jungfraujoch summit ascent, and chalet living beneath the Matterhorn.',
    overview:
      'Traverse Switzerland’s most breathtaking alpine corridors aboard world-famous scenic trains. Experience Lucerne’s medieval charm, Interlaken’s dramatic peaks, and car-free Zermatt’s crisp mountain air.',
    itinerary_json: [
      { day: 1, title: 'Zurich Arrival & Lake Lucerne', details: 'First-class rail transfer to Lucerne and evening lakeside promenade walk.' },
      { day: 2, title: 'Mount Pilatus Golden Round Trip', details: 'Lake steamer, steepest cogwheel railway, and panoramic aerial cableway.' },
      { day: 3, title: 'Lucerne to Interlaken Express', details: 'Scenic train over Brünig Pass into the Bernese Oberland.' },
      { day: 4, title: 'Jungfraujoch — Top of Europe', details: 'Ascend to 3,454m through the Eiger glacier tunnel to the Ice Palace.' },
      { day: 5, title: 'Zermatt & Gornergrat Ridge', details: 'Arrive in Zermatt and ride the open-air railway facing the Matterhorn.' },
      { day: 6, title: 'Alpine Meadow Hike & Fondue Evening', details: 'Guided moderate mountain trail followed by an authentic Swiss chalet fondue.' },
      { day: 7, title: 'Glacier Express to St. Moritz', details: 'Full-day panoramic rail journey across 291 bridges and 91 tunnels.' },
      { day: 8, title: 'Return to Zurich & Departure', details: 'Scenic morning rail back to Zurich Airport.' },
    ],
    inclusions_json: [
      '7 nights in 4 & 5-star alpine boutique hotels',
      '1st Class Swiss Travel Pass & Glacier Express seat reservations',
      'Jungfraujoch & Gornergrat mountain excursion tickets',
      'Daily breakfast and 2 signature Swiss dinners',
    ],
    exclusions_json: [
      'International airfare',
      'Lunches and optional paragliding in Interlaken',
      'Travel insurance',
    ],
    image_url: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 1,
  },
  {
    destinationSlug: 'maldives',
    title: 'Turquoise Atoll Overwater Luxury Escape',
    slug: 'turquoise-atoll-overwater-luxury-escape',
    category: 'Beach Vacations',
    duration_days: 5,
    duration_label: '5 Days / 4 Nights',
    price_per_person: 2790.00,
    discount_price: 2490.00,
    max_group_size: 6,
    difficulty: 'Easy',
    rating_avg: 4.98,
    reviews_count: 1,
    short_description: 'Private overwater lagoon villa, roundtrip scenic seaplane transfers, coral reef snorkeling, and starlit sandbank dining.',
    overview:
      'Step off the seaplane into pure ocean tranquility. Enjoy direct lagoon access from your private sun deck, guided marine biologist reef tours, and all-inclusive gourmet coastal cuisine.',
    itinerary_json: [
      { day: 1, title: 'Malé Arrival & Seaplane Transfer', details: 'Scenic 35-minute seaplane flight to North Ari Atoll and champagne villa welcome.' },
      { day: 2, title: 'House Reef Snorkeling & Spa', details: 'Guided morning swim with sea turtles and sunset couples massage.' },
      { day: 3, title: 'Private Sandbank Picnic & Dolphin Cruise', details: 'Traditional dhoni boat excursion to spot spinner dolphins at dusk.' },
      { day: 4, title: 'Water Sports & Candlelit Beach Dinner', details: 'Complimentary kayaking, paddleboarding, and bespoke 5-course beach dinner.' },
      { day: 5, title: 'Sunrise Breakfast & Departure', details: 'Floating breakfast in your villa pool before seaplane return to Malé.' },
    ],
    inclusions_json: [
      '4 nights in a Sunrise Overwater Pool Villa',
      'Roundtrip domestic seaplane transfers',
      'Half-board gourmet dining & sunset dolphin cruise',
      'Complimentary snorkeling gear & non-motorized water sports',
    ],
    exclusions_json: [
      'International flights to Velana International Airport',
      'SCUBA certification dives and premium cellar wines',
    ],
    image_url: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 1,
  },
  {
    destinationSlug: 'paris-france',
    title: 'Parisian Haute Culture & Champagne Seine Sojourn',
    slug: 'parisian-haute-culture-champagne-seine-sojourn',
    category: 'Cultural Tours',
    duration_days: 6,
    duration_label: '6 Days / 5 Nights',
    price_per_person: 2350.00,
    discount_price: null,
    max_group_size: 10,
    difficulty: 'Easy',
    rating_avg: 4.86,
    reviews_count: 1,
    short_description: 'Curated art walks in the Louvre, Palace of Versailles VIP entry, Montmartre artisan tastings, and Seine dinner cruise.',
    overview:
      'Immerse yourself in the timeless elegance of Paris with an expert art historian and local culinary guide. Stay in a refined boutique hotel steps from Saint-Germain-des-Prés.',
    itinerary_json: [
      { day: 1, title: 'Champs-Élysées & Evening Seine Cruise', details: 'Private airport arrival, check-in at Saint-Germain, and illuminated Seine champagne cruise.' },
      { day: 2, title: 'Louvre Masterpieces & Tuileries Stroll', details: 'Skip-the-line small-group art tour followed by Angelina hot chocolate tasting.' },
      { day: 3, title: 'Palace of Versailles Royal Excursion', details: 'Guided access to the Hall of Mirrors, Grand Trianon, and manicured royal gardens.' },
      { day: 4, title: 'Le Marais Gastronomy & Montmartre', details: 'Morning patisserie & cheese walk, evening sunset at Sacré-Cœur.' },
      { day: 5, title: 'Musée d’Orsay & Eiffel Tower Dinner', details: 'Impressionist gallery tour and curated French dinner near Trocadéro.' },
      { day: 6, title: 'Au Revoir Paris', details: 'Morning café breakfast and private transfer to Charles de Gaulle Airport.' },
    ],
    inclusions_json: [
      '5 nights in a 4-star superior Parisian boutique hotel',
      'Skip-the-line Louvre, Orsay, and Versailles tickets',
      'Seine River Champagne Dinner Cruise',
      'Daily Parisian breakfast and Le Marais food tasting',
    ],
    exclusions_json: [
      'International flights & city tourist tax',
      'Personal expenses and gratuities',
    ],
    image_url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 1,
  },
  {
    destinationSlug: 'dubai-uae',
    title: 'Dubai Royal Skyline & Arabian Desert Glamping',
    slug: 'dubai-royal-skyline-arabian-desert-glamping',
    category: 'Luxury Travel',
    duration_days: 5,
    duration_label: '5 Days / 4 Nights',
    price_per_person: 2150.00,
    discount_price: 1940.00,
    max_group_size: 10,
    difficulty: 'Easy',
    rating_avg: 4.89,
    reviews_count: 1,
    short_description: 'Burj Khalifa VIP sky lounge, private yacht charter past Palm Jumeirah, and luxury desert camp dining under the stars.',
    overview:
      'Discover the dazzling contrast of ultra-modern Dubai and timeless Bedouin desert heritage. Travel in private chauffeured comfort between iconic skyscrapers and serene conservation dunes.',
    itinerary_json: [
      { day: 1, title: 'VIP Arrival & Downtown Dubai', details: 'Check-in near Downtown Boulevard and evening Dubai Fountain promenade.' },
      { day: 2, title: 'Old Dubai Heritage & Burj Khalifa SKY', details: 'Abra water taxi across Dubai Creek, Spice Souk, and Level 148 sunset views.' },
      { day: 3, title: 'Arabian Conservation Desert Safari', details: 'Dune drive, falconry show, camel trek, and gourmet 4-course desert starlight dinner.' },
      { day: 4, title: 'Palm Jumeirah Yacht & Atlantis Day', details: 'Private 3-hour marina yacht cruise and afternoon leisure on the Palm.' },
      { day: 5, title: 'Departure', details: 'Private airport transfer from your hotel.' },
    ],
    inclusions_json: [
      '4 nights in a 5-star luxury hotel in Downtown Dubai',
      'Burj Khalifa At The Top Level 124+125+148 VIP ticket',
      'Luxury Desert Conservation Safari with gourmet dinner',
      '3-hour shared luxury yacht cruise from Dubai Marina',
    ],
    exclusions_json: [
      'International airfare and UAE visa if required',
      'Tourism Dirham hotel fee paid locally',
    ],
    image_url: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 1,
  },
  {
    destinationSlug: 'kashmir-india',
    title: 'Kashmir Dal Lake Houseboat & Gulmarg Family Retreat',
    slug: 'kashmir-dal-lake-houseboat-gulmarg-family-retreat',
    category: 'Family Holidays',
    duration_days: 6,
    duration_label: '6 Days / 5 Nights',
    price_per_person: 980.00,
    discount_price: 850.00,
    max_group_size: 14,
    difficulty: 'Easy',
    rating_avg: 4.91,
    reviews_count: 1,
    short_description: 'Hand-carved heritage houseboats on Dal Lake, Shikara sunset rides, Gulmarg Gondola peaks, and Pahalgam river valleys.',
    overview:
      'Crafted for families and nature lovers, this serene Kashmir journey pairs Srinagar’s floating gardens and Mughal heritage with crisp alpine meadows in Gulmarg and Pahalgam.',
    itinerary_json: [
      { day: 1, title: 'Srinagar Arrival & Heritage Houseboat', details: 'Warm Kahwa tea welcome aboard a luxury cedar houseboat and sunset Shikara ride.' },
      { day: 2, title: 'Mughal Gardens & Old City Craft Trail', details: 'Visit Shalimar Bagh, Nishat Bagh, and Pashmina weaving ateliers.' },
      { day: 3, title: 'Gulmarg Gondola & Snow Meadows', details: 'Cable car ascent up to Phase 2 Apharwat Peak with panoramic Himalayan vistas.' },
      { day: 4, title: 'Pahalgam Saffron Fields & Betaab Valley', details: 'Drive via Pampore saffron terraces to pine-bordered Lidder River.' },
      { day: 5, title: 'Aru Valley Leisure & Kashmiri Wazwan', details: 'Pony ride or riverside picnic followed by a traditional royal feast.' },
      { day: 6, title: 'Return to Srinagar Airport', details: 'Scenic morning drive and airport drop-off.' },
    ],
    inclusions_json: [
      '2 nights luxury houseboat + 3 nights boutique mountain resorts',
      'Daily breakfast & traditional dinner (MAP meal plan)',
      'Private SUV transport with experienced local driver',
      'Shikara ride & Gulmarg Gondola Phase 1 tickets',
    ],
    exclusions_json: [
      'Domestic or international flights to Srinagar',
      'Personal winter gear rentals and pony rides',
    ],
    image_url: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 1,
  },
  {
    destinationSlug: 'santorini-greece',
    title: 'Aegean Caldera Sunset & Cyclades Catamaran Voyage',
    slug: 'aegean-caldera-sunset-cyclades-catamaran-voyage',
    category: 'Honeymoon Packages',
    duration_days: 5,
    duration_label: '5 Days / 4 Nights',
    price_per_person: 2290.00,
    discount_price: 2050.00,
    max_group_size: 8,
    difficulty: 'Easy',
    rating_avg: 4.88,
    reviews_count: 1,
    short_description: 'Cliffside cave suite in Oia, sunset catamaran sailing across volcanic hot springs, and private estate wine tasting.',
    overview:
      'Bask in Cycladic serenity overlooking the Aegean Sea. Designed for effortless romance with hand-picked cave suites, volcanic vineyard tastings, and sea breezes.',
    itinerary_json: [
      { day: 1, title: 'Oia Cave Suite Arrival', details: 'Private port/airport pickup and sunset aperitif overlooking the caldera.' },
      { day: 2, title: 'Fira to Oia Scenic Ridge Walk', details: 'Guided coastal walk with stops at blue-domed chapels and sea cafés.' },
      { day: 3, title: 'Luxury Caldera Catamaran Cruise', details: 'Swim at Red Beach, volcanic hot springs, and onboard Aegean BBQ.' },
      { day: 4, title: 'Pyrgos Village & Volcanic Vineyards', details: 'Tasting of aged Assyrtiko wines at three clifftop estates.' },
      { day: 5, title: 'Departure', details: 'Breakfast on your terrace and private transfer.' },
    ],
    inclusions_json: [
      '4 nights in a boutique caldera-view cave suite',
      'Semi-private sunset catamaran with BBQ & drinks',
      'Guided vineyard tour & 3 wine tastings',
      'Daily Greek breakfast & private transfers',
    ],
    exclusions_json: [
      'Flights or ferry tickets to Santorini',
      'Travel insurance & local accommodation tax',
    ],
    image_url: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 0,
  },
  {
    destinationSlug: 'kyoto-japan',
    title: 'Imperial Kyoto Temples, Tea Ceremony & Arashiyama Trail',
    slug: 'imperial-kyoto-temples-tea-ceremony-arashiyama-trail',
    category: 'Cultural Tours',
    duration_days: 6,
    duration_label: '6 Days / 5 Nights',
    price_per_person: 2640.00,
    discount_price: null,
    max_group_size: 10,
    difficulty: 'Moderate',
    rating_avg: 4.94,
    reviews_count: 1,
    short_description: 'Dawn walks in Fushimi Inari, private matcha ceremony in Gion, Arashiyama bamboo forest, and authentic ryokan stay.',
    overview:
      'Step into living Japanese tradition with insider access to Kyoto’s historic machiya townhouses, zen gardens, and seasonal culinary heritage.',
    itinerary_json: [
      { day: 1, title: 'Kyoto Ryokan Check-in & Pontocho Evening', details: 'Settle into a traditional tatami ryokan with private cedar onsen access.' },
      { day: 2, title: 'Fushimi Inari & Uji Tea Country', details: 'Early morning shrine walk followed by ceremonial matcha grinding in Uji.' },
      { day: 3, title: 'Arashiyama Bamboo & Tenryu-ji', details: 'Sunrise bamboo grove stroll and riverboat cruise along Hozugawa.' },
      { day: 4, title: 'Kinkaku-ji & Gion Cultural Walk', details: 'Golden Pavilion tour and private tea master session in Gion.' },
      { day: 5, title: 'Nara Day Excursion & Kaiseki Feast', details: 'Todai-ji Great Buddha and farewell multi-course Kaiseki dinner.' },
      { day: 6, title: 'Departure', details: 'Shinkansen transfer guidance to Kansai or Tokyo.' },
    ],
    inclusions_json: [
      '5 nights luxury ryokan & boutique Kyoto hotel',
      'Private tea ceremony & Kaiseki dinner',
      'All temple admissions & expert cultural guide',
    ],
    exclusions_json: [
      'International airfare & JR rail passes',
      'Lunches and personal expenses',
    ],
    image_url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=85',
    gallery_json: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    ],
    is_featured: 0,
  },
];

const BLOG_POSTS = [
  {
    title: '10 Hidden Gems in Bali Beyond the Tourist Trail',
    slug: '10-hidden-gems-in-bali-beyond-the-tourist-trail',
    category: 'Destination Guides',
    excerpt: 'From misty Sidemen valley rice paddies to secluded Nusa Ceningan coves, discover the quieter soul of Bali.',
    content:
      'While Ubud and Seminyak rightfully capture the imagination of travelers worldwide, Bali holds a far deeper layer of serenity just beyond its main coastal roads.\n\nStart your morning in Sidemen, an emerald valley shadowed by Mount Agung where farmers still tend terraced paddies using centuries-old subak irrigation systems. Further north, the twin waterfalls of Sekumpul cascade through untouched rainforest canyons.\n\nFor coastal tranquility without crowds, sail across to Nusa Ceningan or spend two nights in Amed on the eastern shoreline, where volcanic black sands meet vibrant coral reefs at sunrise. Staying in small family-owned eco-villas lets you experience authentic Balinese ceremonies, organic farm-to-table cuisine, and unhurried island rhythms.',
    cover_image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=85',
    author_name: 'Elena Vance',
    author_role: 'Senior Travel Curator',
    author_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    read_time_minutes: 6,
    published_at: '2026-11-18',
    is_featured: 1,
  },
  {
    title: 'How to Plan the Ultimate Swiss Alps Scenic Rail Journey',
    slug: 'how-to-plan-the-ultimate-swiss-alps-scenic-rail-journey',
    category: 'Luxury Travel',
    excerpt: 'Everything you need to know about pairing the Glacier Express, Bernina Express, and Jungfraujoch in one seamless itinerary.',
    content:
      'Traveling through Switzerland by train is not merely transportation—it is the centerpiece of the journey itself. With floor-to-ceiling panoramic windows and Swiss precision down to the minute, rail travel reveals valleys and glacier passes inaccessible by road.\n\nBegin in Lucerne to combine lake steamers with Mount Pilatus before heading south to Interlaken and Lauterbrunnen. From there, reserve Excellence Class on the Glacier Express connecting Zermatt and St. Moritz.\n\nPro tip: Pack layers even in midsummer, book panoramic seat reservations at least 60 days ahead during peak seasons, and keep a window-side camera ready as you cross the iconic Landwasser Viaduct.',
    cover_image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=85',
    author_name: 'Marcus Sterling',
    author_role: 'Alpine Specialist',
    author_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    read_time_minutes: 5,
    published_at: '2026-11-29',
    is_featured: 1,
  },
  {
    title: 'A Culinary Weekend in Paris: Croissants, Bistro Classics & Wine',
    slug: 'a-culinary-weekend-in-paris-croissants-bistro-classics-wine',
    category: 'Food & Culture',
    excerpt: 'Navigate Paris neighborhood by neighborhood—from morning boulangeries in Le Marais to candlelit bistros on the Left Bank.',
    content:
      'Paris reveals its heart most generously at the dining table. Skip tourist traps near major monuments and follow locals into historic quartiers where culinary craft remains fiercely protected.\n\nBegin at 8:00 AM in Le Marais for warm pain au chocolat straight from butter-scented ovens, then explore Marché des Enfants Rouges—the city’s oldest covered market.\n\nBy evening, reserve a corner table at a Left Bank neo-bistro in Saint-Germain-des-Prés, pairing seasonal Loire Valley whites with roasted duck confit and artisanal Comté cheese.',
    cover_image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1200&q=85',
    author_name: 'Camille Laurent',
    author_role: 'European Gastronomy Editor',
    author_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    read_time_minutes: 7,
    published_at: '2026-12-06',
    is_featured: 1,
  },
];

async function seedDatabase() {
  await initDatabase();
  await testConnection();

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // 1. Seed Users (Admin + Demo Travelers)
    const adminPass = await bcrypt.hash('Admin@1234', 10);
    const userPass = await bcrypt.hash('Travel@1234', 10);

    await conn.execute(
      `INSERT INTO users (full_name, email, password_hash, phone, country, avatar_url, role)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE full_name = VALUES(full_name), role = VALUES(role)`,
      [
        'Aria Montgomery (Admin)',
        'admin@wanderly.com',
        adminPass,
        '+1 (555) 210-8900',
        'United States',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        'admin',
      ]
    );

    await conn.execute(
      `INSERT INTO users (full_name, email, password_hash, phone, country, avatar_url, role)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE full_name = VALUES(full_name)`,
      [
        'Sophia Bennett',
        'traveler@wanderly.com',
        userPass,
        '+1 (555) 842-3190',
        'United Kingdom',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
        'user',
      ]
    );

    await conn.execute(
      `INSERT INTO users (full_name, email, password_hash, phone, country, avatar_url, role)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE full_name = VALUES(full_name)`,
      [
        'Aarav Sharma',
        'aarav@wanderly.com',
        userPass,
        '+91 98201 44120',
        'India',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        'user',
      ]
    );

    // 2. Seed Destinations
    const destinationIdBySlug = {};
    for (const dest of DESTINATIONS) {
      await conn.execute(
        `INSERT INTO destinations
          (name, slug, country, region, short_description, description, image_url, gallery_json,
           best_time_to_visit, currency, language, climate, highlights_json, is_featured, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE
           name = VALUES(name),
           short_description = VALUES(short_description),
           image_url = VALUES(image_url),
           is_featured = VALUES(is_featured)`,
        [
          dest.name,
          dest.slug,
          dest.country,
          dest.region,
          dest.short_description,
          dest.description,
          dest.image_url,
          JSON.stringify(dest.gallery_json),
          dest.best_time_to_visit,
          dest.currency,
          dest.language,
          dest.climate,
          JSON.stringify(dest.highlights_json),
          dest.is_featured,
        ]
      );
      const [rows] = await conn.execute('SELECT id FROM destinations WHERE slug = ?', [dest.slug]);
      destinationIdBySlug[dest.slug] = rows[0].id;
    }

    // 3. Seed Tour Packages
    const tourIdBySlug = {};
    for (const tour of TOURS) {
      const destinationId = destinationIdBySlug[tour.destinationSlug];
      await conn.execute(
        `INSERT INTO tour_packages
          (destination_id, title, slug, category, duration_days, duration_label, price_per_person,
           discount_price, max_group_size, difficulty, rating_avg, reviews_count, short_description,
           overview, itinerary_json, inclusions_json, exclusions_json, image_url, gallery_json, is_featured, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           price_per_person = VALUES(price_per_person),
           discount_price = VALUES(discount_price),
           is_featured = VALUES(is_featured)`,
        [
          destinationId,
          tour.title,
          tour.slug,
          tour.category,
          tour.duration_days,
          tour.duration_label,
          tour.price_per_person,
          tour.discount_price,
          tour.max_group_size,
          tour.difficulty,
          tour.rating_avg,
          tour.reviews_count,
          tour.short_description,
          tour.overview,
          JSON.stringify(tour.itinerary_json),
          JSON.stringify(tour.inclusions_json),
          JSON.stringify(tour.exclusions_json),
          tour.image_url,
          JSON.stringify(tour.gallery_json),
          tour.is_featured,
        ]
      );
      const [rows] = await conn.execute('SELECT id FROM tour_packages WHERE slug = ?', [tour.slug]);
      tourIdBySlug[tour.slug] = rows[0].id;
    }

    // 4. Seed Reviews (only if reviews table is empty to stay idempotent)
    const [existingReviews] = await conn.execute('SELECT COUNT(*) AS cnt FROM reviews');
    if (existingReviews[0].cnt === 0) {
      const [sophiaRows] = await conn.execute('SELECT id FROM users WHERE email = ?', ['traveler@wanderly.com']);
      const sophiaId = sophiaRows[0]?.id || null;

      const sampleReviews = [
        {
          tourSlug: 'ubud-jungle-sanctuary-nusa-penida-retreat',
          user_id: sophiaId,
          reviewer_name: 'Sophia Bennett',
          reviewer_avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=250&q=80',
          reviewer_location: 'London, UK',
          rating: 5,
          title: 'An unforgettable honeymoon in paradise',
          comment: 'Every detail from our private Ubud infinity villa to the Nusa Penida catamaran was curated with effortless grace. Wanderly thought of touches we never even knew to ask for.',
          is_featured: 1,
        },
        {
          tourSlug: 'swiss-alps-glacier-express-zermatt-panorama',
          user_id: null,
          reviewer_name: 'Daniel & Claire Mercer',
          reviewer_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
          reviewer_location: 'Toronto, Canada',
          rating: 5,
          title: 'Seamless Alpine rail magic',
          comment: 'The Glacier Express Excellence Class and our Matterhorn-facing chalet in Zermatt exceeded every expectation. Our guide made every connection completely stress-free.',
          is_featured: 1,
        },
        {
          tourSlug: 'turquoise-atoll-overwater-luxury-escape',
          user_id: null,
          reviewer_name: 'Priya Nair',
          reviewer_avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80',
          reviewer_location: 'Singapore',
          rating: 5,
          title: 'Pure tranquility in the Maldives',
          comment: 'Stepping directly from our overwater deck into crystal-clear coral reefs was surreal. The sandbank dinner under the stars is a memory we will treasure forever.',
          is_featured: 1,
        },
        {
          tourSlug: 'kashmir-dal-lake-houseboat-gulmarg-family-retreat',
          user_id: null,
          reviewer_name: 'Aarav Sharma',
          reviewer_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
          reviewer_location: 'Mumbai, India',
          rating: 5,
          title: 'Warm hospitality and breathtaking valleys',
          comment: 'Our family loved waking up on Dal Lake with hot Kahwa tea and taking the Gondola up into the Gulmarg snow. Truly well-paced for both kids and grandparents.',
          is_featured: 1,
        },
      ];

      for (const rev of sampleReviews) {
        await conn.execute(
          `INSERT INTO reviews
            (tour_id, user_id, reviewer_name, reviewer_avatar, reviewer_location, rating, title, comment, is_featured)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            tourIdBySlug[rev.tourSlug],
            rev.user_id,
            rev.reviewer_name,
            rev.reviewer_avatar,
            rev.reviewer_location,
            rev.rating,
            rev.title,
            rev.comment,
            rev.is_featured,
          ]
        );
      }
    }

    // 5. Seed Sample Bookings (only if bookings table is empty)
    const [existingBookings] = await conn.execute('SELECT COUNT(*) AS cnt FROM bookings');
    if (existingBookings[0].cnt === 0) {
      const [sophiaRows] = await conn.execute('SELECT id FROM users WHERE email = ?', ['traveler@wanderly.com']);
      const [aaravRows] = await conn.execute('SELECT id FROM users WHERE email = ?', ['aarav@wanderly.com']);
      const sophiaId = sophiaRows[0].id;
      const aaravId = aaravRows[0].id;

      const [b1] = await conn.execute(
        `INSERT INTO bookings
          (booking_reference, user_id, tour_id, travel_date, num_travelers, total_amount, status, payment_status, special_requests, contact_phone, contact_email)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'WND-20270315-8412',
          sophiaId,
          tourIdBySlug['ubud-jungle-sanctuary-nusa-penida-retreat'],
          '2027-03-15',
          2,
          3300.00,
          'confirmed',
          'paid',
          'Honeymoon suite decoration & vegetarian breakfast options',
          '+1 (555) 842-3190',
          'traveler@wanderly.com',
        ]
      );

      await conn.execute(
        `INSERT INTO booking_travelers (booking_id, full_name, age, gender, passport_number, nationality)
         VALUES (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?)`,
        [
          b1.insertId, 'Sophia Bennett', 29, 'Female', 'GBR9928412', 'British',
          b1.insertId, 'Liam Bennett', 31, 'Male', 'GBR9928419', 'British',
        ]
      );

      const [b2] = await conn.execute(
        `INSERT INTO bookings
          (booking_reference, user_id, tour_id, travel_date, num_travelers, total_amount, status, payment_status, special_requests, contact_phone, contact_email)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'WND-20270510-3904',
          aaravId,
          tourIdBySlug['swiss-alps-glacier-express-zermatt-panorama'],
          '2027-05-10',
          2,
          5980.00,
          'pending',
          'paid',
          'Window seats on Glacier Express requested',
          '+91 98201 44120',
          'aarav@wanderly.com',
        ]
      );

      await conn.execute(
        `INSERT INTO booking_travelers (booking_id, full_name, age, gender, passport_number, nationality)
         VALUES (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?)`,
        [
          b2.insertId, 'Aarav Sharma', 34, 'Male', 'IND5510923', 'Indian',
          b2.insertId, 'Meera Sharma', 32, 'Female', 'IND5510924', 'Indian',
        ]
      );
    }

    // 6. Seed Blog Posts
    for (const post of BLOG_POSTS) {
      await conn.execute(
        `INSERT INTO blog_posts
          (title, slug, category, excerpt, content, cover_image, author_name, author_role, author_avatar, read_time_minutes, published_at, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE title = VALUES(title), excerpt = VALUES(excerpt)`,
        [
          post.title,
          post.slug,
          post.category,
          post.excerpt,
          post.content,
          post.cover_image,
          post.author_name,
          post.author_role,
          post.author_avatar,
          post.read_time_minutes,
          post.published_at,
          post.is_featured,
        ]
      );
    }

    // 7. Seed Contact Messages & Newsletter Subscribers
    const [existingContacts] = await conn.execute('SELECT COUNT(*) AS cnt FROM contact_messages');
    if (existingContacts[0].cnt === 0) {
      await conn.execute(
        `INSERT INTO contact_messages (name, email, phone, subject, message, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          'Olivia Carter',
          'olivia.carter@example.com',
          '+1 (555) 390-1122',
          'Custom 10-Day Bali + Maldives Itinerary',
          'Hello Wanderly team! We are planning our anniversary trip in May and would love to combine Ubud with a 4-night overwater stay in the Maldives.',
          'new',
        ]
      );
    }

    await conn.execute(
      `INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)`,
      ['voyager@wanderly.com']
    );

    await conn.commit();
    console.log('Wanderly database seeded successfully!');
    console.log('Demo Admin   -> admin@wanderly.com / Admin@1234');
    console.log('Demo User    -> traveler@wanderly.com / Travel@1234');
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Database seed failed:', err);
      process.exit(1);
    });
}

module.exports = seedDatabase;
