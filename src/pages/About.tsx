import React from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/common/SafeImage';

export const About: React.FC = () => {
  return (
    <div className="p-3 pb-6 space-y-4">
      <div className="h-44 rounded-xl overflow-hidden relative">
        <SafeImage
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80"
          alt="Kirban Performance Heritage"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111216] via-black/40 to-transparent flex items-end p-3.5">
          <h1 className="font-display font-extrabold text-2xl uppercase text-zinc-900">
            About Kirban Performance
          </h1>
        </div>
      </div>

      <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-4 space-y-3 text-xs text-zinc-700 leading-relaxed">
        <p>
          For over three decades, <strong className="text-zinc-900">Kirban Performance</strong> has been a dedicated authority in 1978–1987 GM G-Body and 1984–1987 Buick Turbo Regal restoration and performance parts.
        </p>
        <p>
          From concours-correct Grand National and GNX emblems to Pro-Touring suspension packages and 3.8L SFI Turbo upgrades, our catalog is built for enthusiasts who demand authenticity and measurable performance.
        </p>
        <p className="text-[11px] text-zinc-500 italic">
          Note: This mobile application is a frontend-only interactive prototype inspired by Kirban Performance.
        </p>
      </div>

      <Link
        to="/products"
        className="block w-full text-center bg-[#d9232e] hover:bg-[#b01822] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition"
      >
        Explore Performance Parts
      </Link>
    </div>
  );
};
