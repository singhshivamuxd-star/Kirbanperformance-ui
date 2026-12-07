import React from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES } from '../data/articles';
import { SafeImage } from '../components/common/SafeImage';

export const InnerCircle: React.FC = () => {
  return (
    <div className="p-3 pb-6 space-y-4">
      <div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
          Kirban Inner Circle
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Tech guides, Turbo Regal heritage &amp; restoration insights
        </p>
      </div>

      <div className="space-y-3">
        {ARTICLES.map((art) => (
          <Link
            key={art.id}
            to={`/inner-circle/${art.slug}`}
            className="block bg-white shadow-xs border border-zinc-200 rounded-xl overflow-hidden hover:border-[#d9232e]/50 transition"
          >
            <div className="h-40 bg-zinc-100">
              <SafeImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                <span className="text-[#d9232e]">{art.category}</span>
                <span className="text-zinc-500">{art.date} • {art.readTime}</span>
              </div>
              <h2 className="font-display font-bold text-lg leading-snug text-zinc-900">
                {art.title}
              </h2>
              <p className="text-xs text-zinc-500 line-clamp-2">{art.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
