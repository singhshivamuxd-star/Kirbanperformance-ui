import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Heart, Maximize2, Minus, Plus, ShoppingCart, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ProductCard } from '../components/product/ProductCard';
import { SafeImage } from '../components/common/SafeImage';

const RECENT_KEY = 'kirban_recent_viewed_v1';

export const ProductDetails: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const product = PRODUCTS.find((p) => p.slug === slug);
  const [qty, setQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  useEffect(() => {
    setQty(1);
    setActiveImageIdx(0);
    if (!product) return;

    try {
      const raw = localStorage.getItem(RECENT_KEY);
      const prev: string[] = raw ? JSON.parse(raw) : [];
      const updated = [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
      setRecentIds(updated.filter((id) => id !== product.id));
    } catch {
      // Ignore
    }
  }, [product]);

  if (!product) {
    return (
      <div className="p-6 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-900">Product not found</p>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="px-4 py-2 rounded-lg bg-[#d9232e] text-xs font-bold text-white"
        >
          Browse All Parts
        </button>
      </div>
    );
  }

  const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const wishlisted = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);
  const recentlyViewed = PRODUCTS.filter((p) => recentIds.includes(p.id)).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, qty);
    showToast(`Added ${qty}x ${product.name} to cart`);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
  };

  return (
    <div className="pb-8 space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-3 pt-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-zinc-900"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <span className="text-[11px] font-mono text-zinc-500">SKU: {product.partNumber}</span>
      </div>

      {/* Image Gallery */}
      <div className="px-3 space-y-2">
        <div className="relative aspect-[4/3] bg-white shadow-xs border border-zinc-200 rounded-2xl overflow-hidden">
          <SafeImage
            src={images[activeImageIdx]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Zoom image"
            className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-black/65 backdrop-blur-sm text-zinc-900 flex items-center justify-center"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {images.length > 1 && (
          <div className="flex gap-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                className={`w-14 h-12 rounded-lg overflow-hidden border-2 ${
                  idx === activeImageIdx ? 'border-[#d9232e]' : 'border-transparent opacity-60'
                }`}
              >
                <SafeImage src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Title & Price */}
      <div className="px-3 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded flex items-center gap-1">
            <Check className="w-3 h-3" /> {product.availability}
          </span>
          <span className="text-[10px] font-semibold text-zinc-500 uppercase">
            {product.brand}
          </span>
        </div>

        <h1 className="font-display font-extrabold text-2xl leading-tight text-zinc-900">
          {product.name}
        </h1>

        <div className="flex items-baseline gap-2.5">
          <span className="text-2xl font-extrabold text-zinc-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-zinc-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="px-3 space-y-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center bg-white shadow-xs border border-zinc-200 rounded-xl h-11">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-10 h-full flex items-center justify-center text-zinc-700 hover:text-zinc-900"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-bold text-zinc-900">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="w-10 h-full flex items-center justify-center text-zinc-700 hover:text-zinc-900"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 h-11 bg-[#d9232e] hover:bg-[#b01822] text-white text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>

          <button
            type="button"
            onClick={handleWishlist}
            aria-label="Wishlist"
            className="w-11 h-11 rounded-xl bg-white shadow-xs border border-zinc-200 flex items-center justify-center text-zinc-900"
          >
            <Heart
              className={`w-4 h-4 ${wishlisted ? 'fill-[#d9232e] text-[#d9232e]' : 'text-zinc-700'}`}
            />
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="px-3 space-y-1.5">
        <h2 className="font-display font-bold text-base uppercase tracking-wide text-zinc-900">
          Description
        </h2>
        <p className="text-xs text-zinc-700 leading-relaxed">{product.description}</p>
      </div>

      {/* Specifications */}
      <div className="px-3 space-y-2">
        <h2 className="font-display font-bold text-base uppercase tracking-wide text-zinc-900">
          Specifications
        </h2>
        <div className="bg-white shadow-xs border border-zinc-200 rounded-xl divide-y divide-zinc-200">
          {Object.entries(product.specifications).map(([key, val]) => (
            <div key={key} className="flex justify-between px-3 py-2 text-xs">
              <span className="text-zinc-500">{key}</span>
              <span className="font-semibold text-zinc-900 text-right">{val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Compatible Vehicles */}
      <div className="px-3 space-y-2">
        <h2 className="font-display font-bold text-base uppercase tracking-wide text-zinc-900">
          Illustrative Fitment
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {product.compatibleVehicles.map((v) => (
            <span
              key={v}
              className="text-[11px] bg-white shadow-xs border border-zinc-200 text-zinc-800 px-2.5 py-1 rounded-lg"
            >
              {v}
            </span>
          ))}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="px-3 space-y-2.5 pt-2">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Related Parts
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <div className="px-3 space-y-2.5 pt-2">
          <h2 className="font-display font-bold text-lg uppercase tracking-wide text-zinc-900">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {recentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Image Zoom Modal (Contained inside PhoneScreen) */}
      {zoomOpen && (
        <div className="absolute inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 text-zinc-900 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <SafeImage
            src={images[activeImageIdx]}
            alt={product.name}
            className="w-full max-h-[75%] object-contain rounded-xl"
          />
          <p className="text-xs text-zinc-500 mt-3 text-center">{product.name}</p>
        </div>
      )}
    </div>
  );
};
