import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ProductCard } from '../components/product/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export const ProductListing: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedVehicle, setSelectedVehicle] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1500);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedVehicle !== 'All') {
      list = list.filter((p) =>
        p.compatibleVehicles.some((v) =>
          v.toLowerCase().includes(selectedVehicle.toLowerCase())
        )
      );
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.partNumber.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    list = list.filter((p) => p.price <= maxPrice);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

    return list;
  }, [selectedCategory, selectedVehicle, query, maxPrice, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedVehicle('All');
    setMaxPrice(1500);
    setQuery('');
    setSearchParams({});
  };

  return (
    <div className="p-3 pb-6 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
            {selectedCategory === 'All' ? 'All Parts' : selectedCategory}
          </h1>
          <p className="text-[11px] text-zinc-500">
            {filteredProducts.length} performance parts
          </p>
        </div>
      </div>

      {/* Search within category */}
      <div className="relative">
        <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by part name or SKU..."
          className="w-full bg-white shadow-xs border border-zinc-200 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-900 placeholder-zinc-500 focus:outline-none focus:border-[#d9232e]"
        />
      </div>

      {/* Sort & Filter Bar */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilterSheetOpen(true)}
          className="flex-1 bg-white shadow-xs border border-zinc-200 rounded-xl py-2 px-3 text-xs font-semibold text-zinc-900 flex items-center justify-center gap-1.5"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#d9232e]" />
          Filters
        </button>

        <div className="flex-1 relative">
          <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="w-full bg-white shadow-xs border border-zinc-200 rounded-xl py-2 pl-8 pr-2 text-xs font-semibold text-zinc-900 focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-zinc-900">No matching parts found</p>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#d9232e] underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Mobile Bottom Sheet Filter (Contained inside PhoneScreen) */}
      {filterSheetOpen && (
        <div className="absolute inset-0 z-40 flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setFilterSheetOpen(false)}
          />
          <div className="relative bg-white shadow-xs border-t border-zinc-300 rounded-t-2xl p-4 space-y-4 max-h-[80%] overflow-y-auto phone-scroll z-10">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg uppercase text-zinc-900">
                Filter Parts
              </h2>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-zinc-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Vehicle Filter */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                Vehicle
              </label>
              <select
                value={selectedVehicle}
                onChange={(e) => setSelectedVehicle(e.target.value)}
                className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900"
              >
                <option value="All">All Vehicles</option>
                <option value="Grand National">Buick Grand National</option>
                <option value="GNX">Buick GNX</option>
                <option value="Regal">Buick Regal</option>
                <option value="Turbo T">Buick Turbo T</option>
                <option value="Monte Carlo">Chevrolet Monte Carlo SS</option>
                <option value="Cutlass">Oldsmobile Cutlass</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                <span>Max Price</span>
                <span className="text-zinc-900">${maxPrice}</span>
              </div>
              <input
                type="range"
                min={25}
                max={1500}
                step={25}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#d9232e]"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 py-2.5 rounded-xl bg-white/10 text-xs font-bold text-zinc-900"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#d9232e] text-xs font-bold text-white"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
