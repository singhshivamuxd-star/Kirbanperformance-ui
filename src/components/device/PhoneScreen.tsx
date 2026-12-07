import React from 'react';

interface PhoneScreenProps {
  children: React.ReactNode;
}

/**
 * Inner clipped smartphone screen.
 * All app content, headers, bottom navigation, drawers, modals, and toasts
 * are strictly contained inside this boundary.
 */
export const PhoneScreen: React.FC<PhoneScreenProps> = ({ children }) => {
  return (
    <div
      id="phone-screen"
      className="
        relative w-full h-full
        bg-[#f7f7f8] text-zinc-900
        sm:rounded-[38px]
        overflow-hidden
        flex flex-col
        sm:shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]
      "
    >
      {/* Dynamic Island / Speaker Pill (desktop preview only) */}
      <div className="hidden sm:flex items-center justify-center pt-2.5 pb-1 bg-[#f7f7f8] shrink-0 z-30 pointer-events-none select-none">
        <div className="w-[96px] h-[24px] bg-black rounded-full flex items-center justify-between px-3 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
          <div className="w-2.5 h-2.5 rounded-full bg-[#141720] ring-1 ring-white/10" />
          <div className="w-2 h-2 rounded-full bg-[#0c1a2e]" />
        </div>
      </div>

      {children}
    </div>
  );
};
