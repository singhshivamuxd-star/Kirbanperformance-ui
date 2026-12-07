import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Camera,
  Car,
  ChevronRight,
  Grid,
  HelpCircle,
  Info,
  ShoppingBag,
  X,
} from 'lucide-react';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
}

const drawerLinks = [
  { to: '/vehicle-selector', label: 'Shop by Vehicle', icon: Car },
  { to: '/categories', label: 'All Categories', icon: Grid },
  { to: '/products', label: 'All Performance Parts', icon: ShoppingBag },
  { to: '/gallery', label: 'Customer Gallery', icon: Camera },
  { to: '/inner-circle', label: 'Kirban Inner Circle', icon: BookOpen },
  { to: '/support', label: 'Customer Support & FAQ', icon: HelpCircle },
  { to: '/about', label: 'About Kirban Performance', icon: Info },
];

export const SideDrawer: React.FC<SideDrawerProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-40 flex">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative w-[80%] max-w-[300px] h-full bg-white border-r border-zinc-200 flex flex-col z-10 shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-zinc-200">
          <div>
            <span className="font-display font-extrabold text-lg tracking-wide text-zinc-900 block">
              KIRBAN PERFORMANCE
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#d9232e] font-semibold">
              Classic Muscle &amp; Turbo Regal
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-600 hover:text-zinc-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto phone-scroll py-2">
          {drawerLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 hover:text-zinc-900 border-b border-zinc-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-[#d9232e]" />
                <span>{label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-400" />
            </Link>
          ))}
        </div>

        <div className="p-4 border-t border-zinc-200 bg-zinc-50">
          <p className="text-[11px] text-zinc-500 leading-relaxed">
            Interactive Frontend Prototype. All prices, inventory, and fitment data are illustrative mock data.
          </p>
        </div>
      </aside>
    </div>
  );
};
