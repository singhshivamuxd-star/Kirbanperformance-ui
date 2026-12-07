import React from 'react';
import { GALLERY_VEHICLES } from '../data/articles';
import { SafeImage } from '../components/common/SafeImage';

export const CustomerGallery: React.FC = () => {
  return (
    <div className="p-3 pb-6 space-y-4">
      <div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
          Customer Gallery
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Classic Buick Grand Nationals, GNXs &amp; G-Body builds
        </p>
      </div>

      <div className="space-y-3">
        {GALLERY_VEHICLES.map((v) => (
          <div
            key={v.id}
            className="bg-white shadow-xs border border-zinc-200 rounded-xl overflow-hidden"
          >
            <div className="h-44 bg-zinc-100">
              <SafeImage
                src={v.image}
                alt={`${v.year} ${v.make} ${v.model}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 space-y-1">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-zinc-900">
                  {v.year} {v.make} {v.model}
                </h2>
                <span className="text-[10px] font-semibold bg-white/10 text-zinc-800 px-2 py-0.5 rounded">
                  {v.location}
                </span>
              </div>
              <p className="text-[11px] text-[#d9232e] font-semibold">Owner: {v.owner}</p>
              <p className="text-xs text-zinc-700 leading-relaxed pt-1">{v.highlights}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
