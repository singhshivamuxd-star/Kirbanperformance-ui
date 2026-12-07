import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Camera,
  Car,
  ChevronRight,
  Heart,
  HelpCircle,
  Info,
  ShoppingCart,
  User,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const profileOptions = [
  {
    to: '/vehicle-selector',
    label: 'My Garage / Shop by Vehicle',
    subtitle: 'Select Make, Model & Year',
    icon: Car,
  },
  {
    to: '/wishlist',
    label: 'Saved Wishlist',
    subtitle: 'Parts saved for your build',
    icon: Heart,
  },
  {
    to: '/cart',
    label: 'Shopping Cart',
    subtitle: 'Review items & demo checkout',
    icon: ShoppingCart,
  },
  {
    to: '/gallery',
    label: 'Customer Gallery',
    subtitle: 'Classic Buick & G-Body builds',
    icon: Camera,
  },
  {
    to: '/inner-circle',
    label: 'Kirban Inner Circle',
    subtitle: 'Tech guides & heritage articles',
    icon: BookOpen,
  },
  {
    to: '/support',
    label: 'Customer Support & FAQ',
    subtitle: 'Shipping, returns & warranty',
    icon: HelpCircle,
  },
  {
    to: '/about',
    label: 'About Kirban Performance',
    subtitle: 'Our 35+ year heritage',
    icon: Info,
  },
];

export const Profile: React.FC = () => {
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();

  return (
    <div className="p-3 pb-6 space-y-4">
      {/* Profile Header Card */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
        <div className="w-14 h-14 rounded-full bg-[#d9232e]/10 border border-[#d9232e]/25 text-[#d9232e] flex items-center justify-center shrink-0">
          <User className="w-7 h-7" />
        </div>
        <div className="min-w-0">
          <h1 className="font-display font-extrabold text-xl uppercase text-zinc-900 leading-tight">
            Guest Enthusiast
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            1987 Buick Grand National • Demo Profile
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-2.5">
        <Link
          to="/wishlist"
          className="bg-white border border-zinc-200 rounded-xl p-3 flex items-center justify-between shadow-xs"
        >
          <div>
            <p className="text-[11px] font-semibold text-zinc-500 uppercase">Wishlist</p>
            <p className="text-lg font-extrabold text-zinc-900">{wishlistItems.length}</p>
          </div>
          <Heart className="w-5 h-5 text-[#d9232e]" />
        </Link>

        <Link
          to="/cart"
          className="bg-white border border-zinc-200 rounded-xl p-3 flex items-center justify-between shadow-xs"
        >
          <div>
            <p className="text-[11px] font-semibold text-zinc-500 uppercase">In Cart</p>
            <p className="text-lg font-extrabold text-zinc-900">{itemCount}</p>
          </div>
          <ShoppingCart className="w-5 h-5 text-[#d9232e]" />
        </Link>
      </div>

      {/* Options List */}
      <div className="bg-white border border-zinc-200 rounded-2xl divide-y divide-zinc-100 overflow-hidden shadow-xs">
        {profileOptions.map(({ to, label, subtitle, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center justify-between p-3.5 hover:bg-zinc-50 active:bg-zinc-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-100 text-[#d9232e] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-900">{label}</p>
                <p className="text-[11px] text-zinc-500">{subtitle}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
};
