import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QrCode, Search, X } from 'lucide-react';

export const TopHeader: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [qrOpen, setQrOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/search');
  };

  return (
    <>
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-zinc-200 shrink-0 safe-top">
        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
          <Link to="/" className="flex items-center gap-1.5 shrink-0">
            <div className="w-7 h-7 rounded bg-[#d9232e] flex items-center justify-center font-display font-extrabold text-white text-sm tracking-tighter shadow-sm">
              KP
            </div>
            <div className="leading-none">
              <span className="font-display font-extrabold text-xs tracking-wide text-zinc-900 block">
                KIRBAN
              </span>
              <span className="text-[8px] font-semibold tracking-[0.18em] text-zinc-500 block">
                PERFORMANCE
              </span>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="flex-1 relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchText}
              onFocus={() => navigate('/search')}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search parts, SKU..."
              className="w-full bg-zinc-100 border border-zinc-200 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-zinc-900 placeholder-zinc-500 focus:outline-none focus:bg-white focus:border-[#d9232e] focus:ring-2 focus:ring-[#d9232e]/20 transition-all"
            />
          </form>

          <button
            type="button"
            onClick={() => setQrOpen(true)}
            aria-label="Open QR Code"
            className="w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-900 active:scale-90 transition-all shrink-0"
          >
            <QrCode className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* In-Phone QR Code Modal */}
      {qrOpen && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-5 animate-fade-in">
          <div className="bg-white border border-zinc-200 rounded-2xl p-5 w-full max-w-[280px] text-center space-y-3 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close QR Code"
              className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-zinc-100 text-zinc-600 flex items-center justify-center hover:text-zinc-900"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="font-display font-extrabold text-lg uppercase text-zinc-900">
              Scan to Open
            </h2>
            <p className="text-[11px] text-zinc-500">
              Kirban Performance Mobile App
            </p>

            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 flex items-center justify-center">
              <QrCode className="w-32 h-32 text-zinc-900" strokeWidth={1.5} />
            </div>

            <p className="text-[10px] text-zinc-400">
              Point your phone camera to preview on mobile
            </p>
          </div>
        </div>
      )}
    </>
  );
};
