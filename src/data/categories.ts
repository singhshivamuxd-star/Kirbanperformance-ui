export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  productCount: number;
  image: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Engine, Fuel & Ignition',
    slug: 'engine-fuel-ignition',
    description: 'Turbochargers, gaskets, fuel pumps, injectors & ignition',
    productCount: 48,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-2',
    name: 'Body & Exterior',
    slug: 'body-exterior',
    description: 'Tail lamps, weatherstripping, spoilers & trim',
    productCount: 36,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-3',
    name: 'Suspension & Brakes',
    slug: 'suspension-brakes',
    description: 'Coil springs, control arms, sway bars & brake kits',
    productCount: 42,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-4',
    name: 'Steering',
    slug: 'steering',
    description: 'Steering column bearings, shafts, boxes & tie rods',
    productCount: 19,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-5',
    name: 'Exhaust',
    slug: 'exhaust',
    description: 'Stainless downpipes, cat-back systems & headers',
    productCount: 24,
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-6',
    name: 'Interior & Trunk',
    slug: 'interior-trunk',
    description: 'Dash bezels, seat covers, console & trunk kits',
    productCount: 31,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-7',
    name: 'Gauges',
    slug: 'gauges',
    description: 'Boost gauges, speedometer clusters & pillar pods',
    productCount: 18,
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-8',
    name: 'Transmission',
    slug: 'transmission',
    description: '200-4R rebuild kits, torque converters & coolers',
    productCount: 22,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-9',
    name: 'Wheels',
    slug: 'wheels',
    description: 'GNX-style mesh wheels, center caps & lug nuts',
    productCount: 15,
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-10',
    name: 'Emblems & Decals',
    slug: 'emblems-decals',
    description: 'Grand National, GNX, 3.8L Turbo & T-Type badges',
    productCount: 29,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-11',
    name: 'Apparel',
    slug: 'apparel',
    description: 'Kirban Performance tees, hats & shop jackets',
    productCount: 14,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-12',
    name: 'Books & Literature',
    slug: 'books-literature',
    description: 'Turbo Regal restoration guides & service manuals',
    productCount: 16,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
  },
];
