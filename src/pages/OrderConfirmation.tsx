import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export const OrderConfirmation: React.FC = () => {
  const { state } = useLocation() as {
    state?: { orderNumber?: string; name?: string; total?: number; itemCount?: number };
  };

  const orderNumber = state?.orderNumber || 'KP-DEMO-870547';
  const name = state?.name || 'Enthusiast';
  const total = state?.total ?? 0;
  const itemCount = state?.itemCount ?? 1;

  return (
    <div className="p-4 pb-8 flex flex-col items-center text-center space-y-4 mt-4">
      <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
        <CheckCircle2 className="w-9 h-9" />
      </div>

      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#d9232e]">
          Demo Order Complete
        </span>
        <h1 className="font-display font-extrabold text-2xl uppercase text-zinc-900">
          Thank You, {name}!
        </h1>
        <p className="text-xs text-zinc-500">
          Demo Order #{orderNumber}
        </p>
      </div>

      <div className="w-full bg-white shadow-xs border border-zinc-200 rounded-xl p-4 space-y-2 text-left text-xs">
        <div className="flex justify-between text-zinc-700">
          <span>Items Ordered</span>
          <span className="font-bold text-zinc-900">{itemCount}</span>
        </div>
        <div className="flex justify-between text-zinc-700">
          <span>Demo Total</span>
          <span className="font-bold text-zinc-900">${total.toFixed(2)}</span>
        </div>
      </div>

      <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-300 rounded-xl p-3 leading-relaxed font-medium">
        Notice: This is a frontend-only prototype. No actual order has been placed, and no payment or shipment will occur.
      </p>

      <Link
        to="/"
        className="w-full bg-[#d9232e] hover:bg-[#b01822] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition"
      >
        Continue Shopping
      </Link>
    </div>
  );
};
