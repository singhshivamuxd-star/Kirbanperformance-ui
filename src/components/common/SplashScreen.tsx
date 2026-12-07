import React, { useEffect, useState } from 'react';

export const SplashScreen: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1300);
    const hideTimer = setTimeout(() => setVisible(false), 1750);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`absolute inset-0 z-50 bg-white flex flex-col items-center justify-center p-6 text-center transition-opacity duration-450 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src="/kirban-logo.png"
        alt="Kirban Performance Products"
        className="w-56 h-auto object-contain mb-4"
      />
      <p className="text-[10px] font-bold tracking-[0.22em] text-[#d9232e] uppercase mt-1">
        Performance • Heritage • Authenticity
      </p>
      <div className="w-24 h-1 bg-zinc-200 rounded-full overflow-hidden mt-6">
        <div className="h-full bg-[#d9232e] animate-pulse w-2/3 rounded-full" />
      </div>
    </div>
  );
};
