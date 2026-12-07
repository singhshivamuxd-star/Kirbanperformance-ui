import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SafeImage } from '../components/common/SafeImage';

export const Categories: React.FC = () => {
  return (
    <div className="p-3 pb-6 space-y-4">
      <div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
          Categories
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Browse all 12 classic performance &amp; restoration departments
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${encodeURIComponent(cat.name)}`}
            className="group bg-white shadow-xs border border-zinc-200 rounded-xl overflow-hidden flex flex-col active:scale-[0.98] transition-transform"
          >
            <div className="relative h-24 bg-zinc-100 overflow-hidden">
              <SafeImage
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-1.5 right-2 text-[10px] font-semibold text-zinc-800 bg-black/60 px-1.5 py-0.5 rounded">
                {cat.productCount} parts
              </span>
            </div>
            <div className="p-2.5 flex items-center justify-between gap-1">
              <div className="min-w-0">
                <h2 className="text-xs font-bold text-zinc-900 truncate">{cat.name}</h2>
                <p className="text-[10px] text-zinc-500 line-clamp-1 mt-0.5">
                  {cat.description}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
