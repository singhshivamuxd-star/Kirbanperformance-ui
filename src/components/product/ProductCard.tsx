import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Minus, Plus, ShoppingCart } from 'lucide-react';
import type { Product } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { SafeImage } from '../common/SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { items, addToCart, updateQuantity } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isWishlisted(product.id);
  const [cartPop, setCartPop] = useState(false);
  const [wishPop, setWishPop] = useState(false);

  const cartItem = items.find((i) => i.product.id === product.id);
  const cartQty = cartItem?.quantity ?? 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setCartPop(true);
    setTimeout(() => setCartPop(false), 350);
    showToast(`Added ${product.name} (${cartQty + 1} in cart)`);
  };

  const handleUpdateQty = (e: React.MouseEvent, nextQty: number) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(product.id, nextQty);
    setCartPop(true);
    setTimeout(() => setCartPop(false), 350);
    showToast(
      nextQty <= 0
        ? `Removed ${product.name} from cart`
        : `${product.name}: ${nextQty} in cart`
    );
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    setWishPop(true);
    setTimeout(() => setWishPop(false), 350);
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group bg-white shadow-xs border border-zinc-200 rounded-xl overflow-hidden flex flex-col active:scale-[0.98] transition-transform"
    >
      <div className="relative aspect-[4/3] bg-zinc-100 overflow-hidden">
        <SafeImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-[#d9232e] text-white text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded">
            New
          </span>
        )}
        {!product.isNew && product.originalPrice && (
          <span className="absolute top-2 left-2 bg-zinc-900/90 border border-zinc-300 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded">
            Sale
          </span>
        )}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-zinc-900 hover:bg-black/80 transition-colors"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-transform ${wishPop ? 'animate-pop' : ''} ${
              wishlisted ? 'fill-[#d9232e] text-[#d9232e]' : 'text-zinc-800'
            }`}
          />
        </button>
      </div>

      <div className="p-2.5 flex flex-col flex-1 justify-between gap-2">
        <div>
          <p className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider">
            {product.partNumber}
          </p>
          <h3 className="text-xs font-semibold text-zinc-900 line-clamp-2 leading-snug mt-0.5">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-1 pt-1">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-zinc-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-zinc-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {cartQty > 0 ? (
            <div
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className={`flex items-center bg-[#d9232e] text-white rounded-lg h-8 overflow-hidden shrink-0 ${
                cartPop ? 'animate-pop' : ''
              }`}
            >
              <button
                type="button"
                onClick={(e) => handleUpdateQty(e, cartQty - 1)}
                aria-label="Decrease quantity"
                className="w-6 h-full flex items-center justify-center hover:bg-[#b01822] active:scale-90 transition"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-1.5 text-xs font-bold min-w-[18px] text-center">
                {cartQty}
              </span>
              <button
                type="button"
                onClick={(e) => handleUpdateQty(e, cartQty + 1)}
                aria-label="Increase quantity"
                className="w-6 h-full flex items-center justify-center hover:bg-[#b01822] active:scale-90 transition"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Add ${product.name} to cart`}
              className={`w-8 h-8 rounded-lg bg-[#d9232e] hover:bg-[#b01822] text-white flex items-center justify-center shrink-0 active:scale-90 transition-all ${
                cartPop ? 'animate-pop' : ''
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};
