import React from 'react';

interface PhoneFrameProps {
  children: React.ReactNode;
}

/**
 * Realistic smartphone chassis on desktop (>= 640px) with 9:19.5 aspect ratio,
 * max-width 390px, max-height 850px, metallic bezel, side buttons, and dynamic island.
 * Hidden on real mobile devices (< 640px) for full-screen native-like rendering.
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  return (
    <div
      className="
        relative w-full h-dvh
        sm:w-[min(390px,calc((100dvh-32px)*9/19.5))]
        sm:h-[min(850px,calc(100dvh-32px))]
        sm:max-w-[390px] sm:max-h-[850px]
        sm:rounded-[48px]
        sm:bg-gradient-to-b sm:from-[#2c2f36] sm:via-[#191b20] sm:to-[#101114]
        sm:p-[10px]
        sm:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.12),inset_0_0_2px_rgba(255,255,255,0.25)]
        flex items-center justify-center
      "
    >
      {/* Decorative side hardware buttons (desktop only) */}
      <div className="hidden sm:block absolute -left-[3px] top-[110px] w-[3px] h-[28px] bg-[#2f323a] rounded-l-sm" />
      <div className="hidden sm:block absolute -left-[3px] top-[156px] w-[3px] h-[48px] bg-[#2f323a] rounded-l-sm" />
      <div className="hidden sm:block absolute -left-[3px] top-[214px] w-[3px] h-[48px] bg-[#2f323a] rounded-l-sm" />
      <div className="hidden sm:block absolute -right-[3px] top-[170px] w-[3px] h-[68px] bg-[#2f323a] rounded-r-sm" />

      {children}
    </div>
  );
};
