import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User } from 'lucide-react';

export const TopHeader: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/search');
  };

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-zinc-200 shrink-0 safe-top">
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/kirban-logo.png"
            alt="Kirban Performance Products"
            className="h-7 w-auto object-contain"
          />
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

        <Link
          to="/profile"
          aria-label="Profile"
          className="w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-900 active:scale-90 transition-all shrink-0"
        >
          <User className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
};
