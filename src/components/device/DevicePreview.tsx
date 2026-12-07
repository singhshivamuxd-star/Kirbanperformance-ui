import React from 'react';

interface DevicePreviewProps {
  children: React.ReactNode;
}

/**
 * Outer presentation wrapper.
 * On desktop (>= 640px), renders a centered dark studio backdrop.
 * On mobile (< 640px), renders full-bleed edge-to-edge.
 */
export const DevicePreview: React.FC<DevicePreviewProps> = ({ children }) => {
  return (
    <div className="min-h-dvh w-full bg-[#0d0e11] sm:bg-white sm:flex sm:items-center sm:justify-center sm:p-4 overflow-hidden">
      {children}
    </div>
  );
};
