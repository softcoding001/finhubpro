
import React from 'react';

interface AdProps {
  type: 'header' | 'sidebar' | 'inline' | 'mobile-sticky';
  className?: string;
}

export const AdPlaceholder: React.FC<AdProps> = ({ type, className = "" }) => {
  const styles = {
    header: "w-full h-24 md:h-32 mb-6",
    sidebar: "w-full aspect-[4/5] md:w-[300px] md:h-[600px]",
    inline: "w-full h-48 md:h-64 my-8",
    'mobile-sticky': "fixed bottom-0 left-0 w-full h-16 z-50 md:hidden"
  };

  return (
    <div className={`ad-placeholder border border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 overflow-hidden relative shadow-sm ${styles[type]} ${className}`}>
      <span className="text-[10px] uppercase font-bold absolute top-1 right-2 tracking-widest opacity-40">Advertisement</span>
      <div className="text-center p-4">
        <p className="font-medium text-sm">Ad Space</p>
        <p className="text-xs">{type === 'header' ? '728x90 Leaderboard' : type === 'sidebar' ? '300x600 Skyscraper' : 'Responsive Unit'}</p>
      </div>
    </div>
  );
};
