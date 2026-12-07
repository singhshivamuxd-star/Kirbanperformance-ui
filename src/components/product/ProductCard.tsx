import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { SafeImage } from '../common/SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isWishlisted(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`Added ${product.name} to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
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
            className={`w-3.5 h-3.5 ${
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
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className="w-8 h-8 rounded-lg bg-[#d9232e] hover:bg-[#b01822] text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </Link>
  );
};
