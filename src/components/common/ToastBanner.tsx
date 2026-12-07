import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ToastBanner: React.FC = () => {
  const { toast } = useToast();
  if (!toast) return null;

  return (
    <div className="absolute bottom-[74px] left-3 right-3 z-50 pointer-events-none flex justify-center animate-fade-in">
      <div className="bg-zinc-900/95 backdrop-blur-md border border-white/15 text-white text-xs font-medium px-3.5 py-2.5 rounded-xl shadow-xl flex items-center gap-2 max-w-full">
        <CheckCircle2 className="w-4 h-4 text-[#d9232e] shrink-0" />
        <span className="truncate">{toast.text}</span>
      </div>
    </div>
  );
};
