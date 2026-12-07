import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { SafeImage } from '../components/common/SafeImage';

export const Wishlist: React.FC = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleMoveToCart = (product: (typeof items)[0]) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    showToast(`Moved ${product.name} to cart`);
  };

  return (
    <div className="p-3 pb-6 space-y-4">
      <div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
          Wishlist ({items.length})
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">Saved parts for your build</p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white shadow-xs border border-zinc-200 rounded-2xl p-8 text-center space-y-3 mt-4">
          <div className="w-12 h-12 rounded-full bg-[#d9232e]/15 text-[#d9232e] flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-zinc-900">Your wishlist is empty</h2>
          <p className="text-xs text-zinc-500">
            Tap the heart icon on any part to save it here for later.
          </p>
          <Link
            to="/products"
            className="inline-block bg-[#d9232e] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl"
          >
            Browse Parts
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-xs border border-zinc-200 rounded-xl p-2.5 flex gap-3"
            >
              <Link to={`/product/${product.slug}`} className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <Link
                    to={`/product/${product.slug}`}
                    className="text-xs font-bold text-zinc-900 line-clamp-2 leading-snug"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm font-extrabold text-zinc-900 mt-1">
                    ${product.price.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1.5">
                  <button
                    type="button"
                    onClick={() => handleMoveToCart(product)}
                    className="flex-1 bg-[#d9232e] hover:bg-[#b01822] text-white text-[11px] font-bold py-1.5 px-2.5 rounded-lg flex items-center justify-center gap-1"
                  >
                    <ShoppingCart className="w-3 h-3" /> Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      removeFromWishlist(product.id);
                      showToast('Removed from wishlist');
                    }}
                    aria-label="Remove"
                    className="w-8 h-7 rounded-lg bg-white/5 text-zinc-500 hover:text-zinc-900 flex items-center justify-center"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
