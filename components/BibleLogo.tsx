
import React from 'react';

interface LogoProps {
  layout?: 'centered' | 'horizontal';
}

const DevotionalLogo: React.FC<LogoProps> = ({ layout = 'centered' }) => {
  return (
    <div className={`flex flex-col ${layout === 'horizontal' ? 'items-start' : 'items-center'} select-none px-4 text-center sm:text-left`}>
      <div className="relative">
        <h2 className="flex flex-col gap-0">
          <span className="font-display italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem] tracking-tight leading-[0.9] text-white drop-shadow-md">
            Devocional
          </span>
          <span className="font-sans-modern font-black text-3xl sm:text-5xl md:text-6xl lg:text-[5.5rem] tracking-[0.1em] leading-none uppercase fire-pulse">
            Expositivo
          </span>
        </h2>
        
        <div className="mt-6 flex items-center justify-center sm:justify-start gap-4">
          <div className="h-[1.5px] w-12 bg-amber-500/60" />
          <h1 className="font-sans-modern text-xs sm:text-sm font-bold tracking-[0.8em] text-white uppercase opacity-90">
            P.A.L.A.V.R.A
          </h1>
          <div className="h-[1.5px] w-12 bg-amber-500/60" />
        </div>
      </div>
    </div>
  );
};

export default DevotionalLogo;
