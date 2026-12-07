export interface Article {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  content: string[];
}

export interface GalleryVehicle {
  id: string;
  owner: string;
  location: string;
  year: number;
  model: string;
  make: string;
  image: string;
  highlights: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: '1987 Buick GNX: Inside the Legend That Shook Detroit',
    slug: '1987-buick-gnx-inside-the-legend',
    date: 'Nov 18, 2026',
    category: 'Heritage',
    readTime: '5 min read',
    excerpt:
      'Only 547 examples were built with ASC/McLaren. Here is what made the GNX the quickest American production car of 1987.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    content: [
      'When Buick partnered with ASC/McLaren for the final year of the rear-wheel-drive Regal Grand National, the goal was simple: build a send-off worthy of the Turbo V6.',
      'The GNX received a Garrett T-3 turbocharger with a ceramic impeller, a larger intercooler, a custom Stewart-Warner analog instrument cluster, and a unique torque-arm rear suspension.',
      'Conservatively rated at 276 horsepower and 360 lb-ft of torque, independent road tests clocked the GNX at 0–60 mph in 4.7 seconds and the quarter mile in 13.4 seconds—outrunning contemporary Ferraris and Corvettes.',
    ],
  },
  {
    id: 'art-2',
    title: 'G-Body Suspension Geometry: Fixing Factory Flex',
    slug: 'g-body-suspension-geometry-fixing-flex',
    date: 'Nov 04, 2026',
    category: 'Tech Guide',
    readTime: '6 min read',
    excerpt:
      'How variable-rate coil springs, polyurethane bushings, and a steering shaft upgrade transform 1980s GM G-Body handling.',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
    content: [
      'Factory 1978–1987 GM G-Body cars were engineered for boulevard comfort, which left plenty of room for improvement in body roll and steering precision.',
      'Start with the front end: replacing worn rubber control arm bushings with graphite-impregnated polyurethane and swapping the factory rag-joint steering shaft for a U-joint shaft immediately sharpens turn-in.',
      'Pair those upgrades with 520 lb/in variable-rate front coil springs and a 1.25-inch hollow chromoly sway bar to keep the chassis flat without sacrificing street ride quality.',
    ],
  },
  {
    id: 'art-3',
    title: '3.8L SFI Turbo Boost Control & Fueling Basics',
    slug: '38l-sfi-turbo-boost-control-basics',
    date: 'Oct 21, 2026',
    category: 'Performance',
    readTime: '4 min read',
    excerpt:
      'Before turning up the boost on your Turbo Regal, make sure your fuel pump, injectors, and downpipe seal are up to the task.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
    content: [
      'The 1986–1987 intercooled 3.8L Turbo V6 responds remarkably well to airflow and boost upgrades, but safe power always starts with fueling.',
      'A 255 LPH in-tank fuel pump, hot-wire kit, and flow-matched 60 lb/hr injectors provide the headroom needed for higher boost without leaning out.',
      'Finally, a 3-inch mandrel-bent stainless downpipe paired with a dead-soft copper exhaust gasket eliminates backpressure and keeps boost response crisp.',
    ],
  },
];

export const GALLERY_VEHICLES: GalleryVehicle[] = [
  {
    id: 'gal-1',
    owner: 'Marcus T.',
    location: 'Allentown, PA',
    year: 1987,
    make: 'Buick',
    model: 'Grand National',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    highlights: 'Pro Touring Suspension Kit, 3" Stainless Downpipe, GNX 16x8 Mesh Wheels',
  },
  {
    id: 'gal-2',
    owner: 'Elena R.',
    location: 'Detroit, MI',
    year: 1987,
    make: 'Buick',
    model: 'GNX #312',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
    highlights: 'Concours restoration with Kirban reproduction emblems & interior trim',
  },
  {
    id: 'gal-3',
    owner: 'Devon K.',
    location: 'Charlotte, NC',
    year: 1986,
    make: 'Buick',
    model: 'T-Type',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    highlights: '60 lb/hr Injectors, 200-4R Stage 2 Rebuild, Dual A-Pillar Boost Gauge',
  },
  {
    id: 'gal-4',
    owner: 'Chris M.',
    location: 'Dallas, TX',
    year: 1987,
    make: 'Chevrolet',
    model: 'Monte Carlo SS',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80',
    highlights: 'G-Body Front Coil Springs, Rear Disc Brake Package, EFI Fuel Tank Kit',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Shipping',
    question: 'How are orders shipped in this demo?',
    answer:
      'This is a frontend-only interactive prototype. No real orders are processed or shipped. In a live store, standard ground and expedited freight options are calculated at checkout.',
  },
  {
    id: 'faq-2',
    category: 'Returns',
    question: 'What is the standard return policy for unused parts?',
    answer:
      'Unused, uninstalled parts in original packaging are typically eligible for return within 30 days of delivery. Electrical components and custom-ordered items may carry specific restrictions.',
  },
  {
    id: 'faq-3',
    category: 'Warranty',
    question: 'Do Kirban Performance parts carry a warranty?',
    answer:
      'Most Kirban Performance reproduction and suspension components carry a 1-year limited warranty against manufacturing defects. Racing and competition parts are sold as-is.',
  },
  {
    id: 'faq-4',
    category: 'Technical Support',
    question: 'How do I verify vehicle fitment?',
    answer:
      'Vehicle compatibility shown in this prototype is illustrative mock data. Always verify your exact VIN, RPO codes, and chassis measurements before ordering parts for a classic vehicle.',
  },
  {
    id: 'faq-5',
    category: 'International Sales',
    question: 'Do you support international enthusiasts?',
    answer:
      'Yes! Turbo Regal and G-Body enthusiasts worldwide rely on Kirban Performance parts. International shipping quotes are normally arranged based on package weight and destination.',
  },
];
