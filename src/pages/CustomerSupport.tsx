import React, { useState } from 'react';
import { ChevronDown, Mail, Phone } from 'lucide-react';
import { FAQ_ITEMS } from '../data/articles';

export const CustomerSupport: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="p-3 pb-6 space-y-4">
      <div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wide text-zinc-900">
          Customer Support
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          FAQ, shipping, returns, warranty &amp; technical support
        </p>
      </div>

      <div className="space-y-2">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="bg-white shadow-xs border border-zinc-200 rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex items-center justify-between p-3.5 text-left gap-2"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#d9232e] block">
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-zinc-900">{item.question}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-3.5 pb-3.5 text-xs text-zinc-700 leading-relaxed border-t border-zinc-200 pt-2.5">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Card */}
      <div className="bg-white shadow-xs border border-zinc-200 rounded-xl p-4 space-y-2.5">
        <h2 className="font-display font-bold text-base uppercase text-zinc-900">
          Contact Information (Demo)
        </h2>
        <div className="flex items-center gap-2.5 text-xs text-zinc-700">
          <Phone className="w-4 h-4 text-[#d9232e]" />
          <span>(215) 555-0187 — Mon–Fri 9am–5pm EST</span>
        </div>
        <div className="flex items-center gap-2.5 text-xs text-zinc-700">
          <Mail className="w-4 h-4 text-[#d9232e]" />
          <span>support@kirbanperformance.example</span>
        </div>
      </div>
    </div>
  );
};
