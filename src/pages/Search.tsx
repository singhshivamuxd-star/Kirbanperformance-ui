import React, { useMemo, useState } from 'react';
import { Clock, Search as SearchIcon, TrendingUp, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

const POPULAR_SEARCHES = [
  'Grand National',
  'GNX',
  'Coil Springs',
  'Downpipe',
  'Dash Bezel',
  'KP-6582',
];

const RECENT_SEARCH_KEY = 'kirban_recent_searches_v1';

export const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_SEARCH_KEY);
      return raw ? JSON.parse(raw) : ['Turbo 3.8L', 'G-Body'];
    } catch {
      return [];
    }
  });

  const saveSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...recent.filter((r) => r !== clean)].slice(0, 6);
    setRecent(next);
    try {
      localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.partNumber.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.compatibleVehicles.some((v) => v.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="p-3 pb-6 space-y-4">
      <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
        Search Parts
      </h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveSearch(query);
        }}
        className="relative"
      >
        <SearchIcon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search product, part # (KP-...), or vehicle..."
          className="w-full bg-white shadow-xs border border-zinc-300 rounded-xl pl-10 pr-9 py-2.5 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:border-[#d9232e] focus:ring-2 focus:ring-[#d9232e]/20 focus:scale-[1.01] transition-all duration-200"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-900"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {!query.trim() ? (
        <div className="space-y-5 pt-1">
          {recent.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Recent Searches
              </h2>
              <div className="flex flex-wrap gap-2">
                {recent.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-lg bg-white shadow-xs border border-zinc-200 text-xs text-zinc-800 hover:border-[#d9232e]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[#d9232e]" /> Popular Searches
            </h2>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    saveSearch(term);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white shadow-xs border border-zinc-200 text-xs text-zinc-800 hover:border-[#d9232e]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-zinc-500">
            {results.length} {results.length === 1 ? 'result' : 'results'} for &ldquo;{query}&rdquo;
          </p>
          {results.length === 0 ? (
            <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-6 text-center">
              <p className="text-sm font-semibold text-zinc-900">No matching parts</p>
              <p className="text-xs text-zinc-500 mt-1">
                Try searching &ldquo;Grand National&rdquo;, &ldquo;GNX&rdquo;, &ldquo;Brake&rdquo;, or &ldquo;KP-6582&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
