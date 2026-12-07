import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Car, ChevronRight, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ARTICLES, GALLERY_VEHICLES } from '../data/articles';
import { ProductCard } from '../components/product/ProductCard';
import { SafeImage } from '../components/common/SafeImage';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=85',
];

export const Home: React.FC = () => {
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <div className="pb-6 space-y-6">
      {/* Hero Section */}
      <section className="relative h-[320px] overflow-hidden">
        {HERO_IMAGES.map((src, idx) => (
          <SafeImage
            key={src}
            src={src}
            alt="Classic American Muscle Car"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              idx === heroIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/75 to-white/20" />
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          <span className="inline-block w-fit bg-[#d9232e] text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded mb-2">
            1978–1988 GM G-Body &amp; Turbo Regal
          </span>
          <h1 className="font-display font-extrabold text-3xl leading-[0.95] tracking-tight text-zinc-900 uppercase">
            PERFORMANCE.
            <br />
            HERITAGE.
            <br />
            <span className="text-[#d9232e]">AUTHENTICITY.</span>
          </h1>
          <p className="text-xs text-zinc-700 mt-2 max-w-[90%]">
            Precision restoration &amp; performance parts for Buick Grand National, GNX, T-Type &amp; classic muscle.
          </p>
          <div className="flex items-center gap-2.5 mt-4">
            <Link
              to="/products"
              className="flex-1 bg-[#d9232e] hover:bg-[#b01822] text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 transition"
            >
              Shop Now <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/categories"
              className="flex-1 bg-white/90 hover:bg-white border border-zinc-300 text-zinc-900 text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg text-center transition"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by Vehicle Banner */}
      <section className="px-3">
        <Link
          to="/vehicle-selector"
          className="flex items-center justify-between bg-white border border-zinc-200 rounded-xl p-3.5 shadow-xs hover:border-[#d9232e]/50 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#d9232e]/15 border border-[#d9232e]/30 flex items-center justify-center text-[#d9232e]">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base uppercase tracking-wide text-zinc-900">
                Shop by Vehicle
              </h2>
              <p className="text-[11px] text-zinc-500">
                Select Make, Model &amp; Year (Buick, Chevy, Ford...)
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-zinc-500" />
        </Link>
      </section>

      {/* Shop by Category */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-3">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Shop by Category
          </h2>
          <Link to="/categories" className="text-xs font-semibold text-[#d9232e] flex items-center gap-0.5">
            View All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-3">
          {CATEGORIES.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="w-[120px] shrink-0 bg-white shadow-xs border border-zinc-200 rounded-xl overflow-hidden"
            >
              <div className="h-[74px] bg-zinc-100">
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2">
                <p className="text-[11px] font-semibold text-zinc-900 line-clamp-2 leading-tight">
                  {cat.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-3 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Featured Products
          </h2>
          <Link to="/products" className="text-xs font-semibold text-[#d9232e]">
            See All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="px-3 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Best Sellers
          </h2>
          <Link to="/products?sort=popular" className="text-xs font-semibold text-[#d9232e]">
            See All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="px-3 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            New Arrivals
          </h2>
          <Link to="/products?sort=newest" className="text-xs font-semibold text-[#d9232e]">
            See All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Kirban Performance */}
      <section className="px-3">
        <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-4 space-y-3">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Why Kirban Performance?
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Award, title: '35+ Years', desc: 'Turbo Regal & G-Body authority' },
              { icon: Wrench, title: 'Exact Fitment', desc: 'OEM-spec reproductions' },
              { icon: ShieldCheck, title: 'Enthusiast Tested', desc: 'Track & street proven' },
              { icon: Truck, title: 'Fast Dispatch', desc: 'Demo prototype catalog' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-zinc-100 border border-zinc-200 rounded-lg p-2.5">
                <Icon className="w-4 h-4 text-[#d9232e] mb-1.5" />
                <p className="text-xs font-bold text-zinc-900">{title}</p>
                <p className="text-[10px] text-zinc-500 leading-tight mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Gallery Preview */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-3">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Customer Gallery
          </h2>
          <Link to="/gallery" className="text-xs font-semibold text-[#d9232e]">
            View Gallery
          </Link>
        </div>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-3">
          {GALLERY_VEHICLES.map((v) => (
            <Link
              key={v.id}
              to="/gallery"
              className="w-[180px] shrink-0 bg-white shadow-xs border border-zinc-200 rounded-xl overflow-hidden"
            >
              <div className="h-[105px]">
                <SafeImage src={v.image} alt={v.model} className="w-full h-full object-cover" />
              </div>
              <div className="p-2.5">
                <p className="text-xs font-bold text-zinc-900 truncate">
                  {v.year} {v.make} {v.model}
                </p>
                <p className="text-[10px] text-zinc-500 truncate">{v.owner} • {v.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="px-3 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Kirban Inner Circle
          </h2>
          <Link to="/inner-circle" className="text-xs font-semibold text-[#d9232e]">
            All Articles
          </Link>
        </div>
        <div className="space-y-2.5">
          {ARTICLES.slice(0, 2).map((art) => (
            <Link
              key={art.id}
              to={`/inner-circle/${art.slug}`}
              className="flex gap-3 bg-white shadow-xs border border-zinc-200 rounded-xl p-2.5"
            >
              <SafeImage
                src={art.image}
                alt={art.title}
                className="w-20 h-20 rounded-lg object-cover shrink-0"
              />
              <div className="flex flex-col justify-between py-0.5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#d9232e]">
                    {art.category}
                  </span>
                  <h3 className="text-xs font-bold text-zinc-900 line-clamp-2 leading-snug mt-0.5">
                    {art.title}
                  </h3>
                </div>
                <span className="text-[10px] text-zinc-500">{art.date} • {art.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-3 pt-4 border-t border-zinc-200 text-center space-y-2">
        <p className="font-display font-bold text-sm tracking-wider text-zinc-900">
          KIRBAN PERFORMANCE
        </p>
        <p className="text-[10px] text-zinc-500 leading-relaxed">
          Frontend-only mobile e-commerce prototype. Sample prices, availability, and vehicle fitment are illustrative mock data.
        </p>
        <div className="flex justify-center gap-4 text-[11px] text-zinc-500 pt-1">
          <Link to="/support" className="hover:text-zinc-900">Support</Link>
          <Link to="/about" className="hover:text-zinc-900">About</Link>
          <Link to="/gallery" className="hover:text-zinc-900">Gallery</Link>
        </div>
      </footer>
    </div>
  );
};
