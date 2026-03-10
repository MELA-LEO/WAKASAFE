'use client';

import { useLanguage } from '@/lib/context';
import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import '@/lib/animations.css';

export function FloatingSOSButton() {
  const { t } = useLanguage();
  const router = useRouter();

  const handleClick = () => {
    router.push('/sos');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50 group"
      aria-label="Emergency SOS Button"
      title={t('sos.button') || 'Emergency SOS'}
    >
      {/* Pulse ring animation */}
      <div className="absolute inset-0 animate-pulse-ring rounded-full"></div>

      {/* Main button */}
      <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-2xl hover:shadow-red-500/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-red-600">
        {/* Inner pulse */}
        <div className="absolute inset-2 bg-red-400 rounded-full animate-pulse-slow opacity-20"></div>

        {/* Icon and text */}
        <div className="relative flex flex-col items-center justify-center gap-0.5">
          <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white drop-shadow-lg" />
          <span className="text-xs sm:text-xs md:text-sm font-bold text-white drop-shadow-lg leading-tight">
            {t('sos.button') || 'SOS'}
          </span>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Floating label - shows on hover */}
      <div className="absolute bottom-20 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-lg whitespace-nowrap">
          {t('sos.title') || 'Emergency SOS'}
          <div className="absolute bottom-0 right-2 transform translate-y-full">
            <div className="w-2 h-2 bg-slate-900 transform rotate-45"></div>
          </div>
        </div>
      </div>
    </button>
  );
}
