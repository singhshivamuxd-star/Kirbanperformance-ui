import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Checkout: React.FC = () => {
  const { items, subtotal, estimatedShipping, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState('Alex Mercer');
  const [email, setEmail] = useState('alex@example.com');
  const [address, setAddress] = useState('1987 Turbo Regal Way');
  const [city, setCity] = useState('Allentown, PA 18104');
  const [delivery, setDelivery] = useState<'ground' | 'express'>('ground');

  const finalShipping = delivery === 'express' ? 34.95 : estimatedShipping;
  const finalTotal = subtotal + finalShipping;

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `KP-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const snapshot = {
      orderNumber: orderNum,
      name,
      total: finalTotal,
      itemCount: items.reduce((s, i) => s + i.quantity, 0),
    };
    clearCart();
    navigate('/order-confirmation', { state: snapshot });
  };

  if (items.length === 0) {
    return (
      <div className="p-6 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-900">Your cart is empty</p>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="px-4 py-2 rounded-lg bg-[#d9232e] text-xs font-bold text-white"
        >
          Browse Parts
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handlePlaceDemoOrder} className="p-3 pb-8 space-y-4">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-zinc-900"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </button>

      <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
        Demo Checkout
      </h1>

      <div className="flex items-start gap-2 bg-amber-50 border border-amber-300 rounded-xl p-3">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
          Frontend-only prototype. No payment is processed and no real order is submitted.
        </p>
      </div>

      {/* Contact */}
      <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-3.5 space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-700">
          Contact Details
        </h2>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900"
        />
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900"
        />
      </div>

      {/* Shipping */}
      <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-3.5 space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-700">
          Shipping Address
        </h2>
        <input
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Street Address"
          className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900"
        />
        <input
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City, State &amp; ZIP"
          className="w-full bg-zinc-100 border border-zinc-300 rounded-lg px-3 py-2 text-xs text-zinc-900"
        />
      </div>

      {/* Delivery Option */}
      <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-3.5 space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-700">
          Delivery Option
        </h2>
        <label className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-100 border border-zinc-200 text-xs cursor-pointer">
          <div className="flex items-center gap-2">
            <input
              type="radio"
              name="delivery"
              checked={delivery === 'ground'}
              onChange={() => setDelivery('ground')}
              className="accent-[#d9232e]"
            />
            <span className="text-zinc-900 font-medium">Standard Ground (Demo)</span>
          </div>
          <span className="font-bold text-zinc-900">
            {estimatedShipping === 0 ? 'FREE' : `$${estimatedShipping.toFixed(2)}`}
          </span>
        </label>

        <label className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-100 border border-zinc-200 text-xs cursor-pointer">
          <div className="flex items-center gap-2">
            <input
              type="radio"
              name="delivery"
              checked={delivery === 'express'}
              onChange={() => setDelivery('express')}
              className="accent-[#d9232e]"
            />
            <span className="text-zinc-900 font-medium">2-Day Air Express (Demo)</span>
          </div>
          <span className="font-bold text-zinc-900">$34.95</span>
        </label>
      </div>

      {/* Summary */}
      <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-4 space-y-2">
        <div className="flex justify-between text-xs text-zinc-700">
          <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs text-zinc-700">
          <span>Shipping</span>
          <span>{finalShipping === 0 ? 'FREE' : `$${finalShipping.toFixed(2)}`}</span>
        </div>
        <div className="border-t border-zinc-200 pt-2 flex justify-between text-sm font-extrabold text-zinc-900">
          <span>Demo Total</span>
          <span>${finalTotal.toFixed(2)}</span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-[#d9232e] hover:bg-[#b01822] text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition"
      >
        Place Demo Order
      </button>
    </form>
  );
};
