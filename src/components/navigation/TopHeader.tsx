import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface TopHeaderProps {
  onOpenMenu: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenMenu }) => {
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-zinc-200 shrink-0 safe-top">
      {/* Promo Bar */}
      <div className="bg-[#d9232e] text-white text-[10px] font-semibold tracking-wider uppercase py-1 overflow-hidden">
        <div className="animate-marquee">
          <span className="px-6">
            Free Demo Shipping on Orders $250+ • Turbo Regal &amp; G-Body Specialists
          </span>
          <span className="px-6">
            Free Demo Shipping on Orders $250+ • Turbo Regal &amp; G-Body Specialists
          </span>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-900 active:scale-95 transition"
          >
            <Menu className="w-4 h-4" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#d9232e] flex items-center justify-center font-display font-extrabold text-white text-sm tracking-tighter shadow-sm">
              KP
            </div>
            <div className="leading-none">
              <span className="font-display font-extrabold text-sm tracking-wide text-zinc-900 block">
                KIRBAN
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-zinc-500 block">
                PERFORMANCE
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            to="/search"
            aria-label="Search"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 transition"
          >
            <Search className="w-4 h-4" />
          </Link>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative w-9 h-9 rounded-lg flex items-center justify-center text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 transition"
          >
            <Heart className="w-4 h-4" />
            {wishlistItems.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#d9232e]" />
            )}
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative w-9 h-9 rounded-lg flex items-center justify-center text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 transition"
          >
            <ShoppingCart className="w-4 h-4" />
            {itemCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#d9232e] text-white text-[10px] font-bold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};
