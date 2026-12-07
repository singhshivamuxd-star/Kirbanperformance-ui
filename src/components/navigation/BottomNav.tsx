import React from 'react';
import { NavLink } from 'react-router-dom';
import { Grid, Heart, Home, Search, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/categories', label: 'Categories', icon: Grid },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/cart', label: 'Cart', icon: ShoppingCart, showBadge: true },
];

export const BottomNav: React.FC = () => {
  const { itemCount } = useCart();

  return (
    <nav className="sticky bottom-0 shrink-0 bg-white/95 backdrop-blur-md border-t border-zinc-200 safe-bottom z-20">
      <div className="grid grid-cols-5 h-[58px]">
        {navItems.map(({ to, label, icon: Icon, end, showBadge }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-[#d9232e]' : 'text-zinc-500 hover:text-zinc-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} />
                  {showBadge && itemCount > 0 && (
                    <span
                      key={itemCount}
                      className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#d9232e] text-white text-[9px] font-bold flex items-center justify-center animate-pop"
                    >
                      {itemCount}
                    </span>
                  )}
                </div>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
