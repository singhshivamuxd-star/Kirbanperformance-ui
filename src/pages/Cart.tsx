import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SafeImage } from '../components/common/SafeImage';

export const Cart: React.FC = () => {
  const { items, updateQuantity, removeFromCart, subtotal, estimatedShipping, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="p-3 pb-6 space-y-4">
      <div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
          Shopping Cart
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          {items.length === 0 ? 'No items in cart' : `${items.length} unique part(s)`}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white shadow-xs border border-zinc-200 rounded-2xl p-8 text-center space-y-3 mt-4">
          <div className="w-12 h-12 rounded-full bg-[#d9232e]/15 text-[#d9232e] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-zinc-900">Your cart is empty</h2>
          <p className="text-xs text-zinc-500">
            Explore our Turbo Regal &amp; G-Body performance catalog to get started.
          </p>
          <Link
            to="/products"
            className="inline-block bg-[#d9232e] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl"
          >
            Shop Parts
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-2.5">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white shadow-xs border border-zinc-200 rounded-xl p-2.5 flex gap-3"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="w-20 h-20 rounded-lg overflow-hidden shrink-0"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex justify-between gap-2">
                    <Link
                      to={`/product/${product.slug}`}
                      className="text-xs font-bold text-zinc-900 line-clamp-2 leading-snug"
                    >
                      {product.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label="Remove item"
                      className="text-zinc-500 hover:text-[#d9232e] shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-extrabold text-zinc-900">
                      ${(product.price * quantity).toFixed(2)}
                    </span>

                    <div className="flex items-center bg-zinc-100 border border-zinc-200 rounded-lg h-7">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-7 h-full flex items-center justify-center text-zinc-700"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-zinc-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-7 h-full flex items-center justify-center text-zinc-700"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-4 space-y-2.5">
            <div className="flex justify-between text-xs text-zinc-700">
              <span>Subtotal</span>
              <span className="font-semibold text-zinc-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-zinc-700">
              <span>Estimated Demo Shipping</span>
              <span className="font-semibold text-zinc-900">
                {estimatedShipping === 0 ? 'FREE' : `$${estimatedShipping.toFixed(2)}`}
              </span>
            </div>
            <div className="border-t border-zinc-200 pt-2.5 flex justify-between text-sm font-extrabold text-zinc-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full mt-2 bg-[#d9232e] hover:bg-[#b01822] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition"
            >
              Proceed to Demo Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};
