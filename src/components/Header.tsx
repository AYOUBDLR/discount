import React from 'react';
import { Tag, ShieldCheck, Flame, Search } from 'lucide-react';

interface HeaderProps {
  onOpenTester: () => void;
  claimedCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTester, claimedCount }) => {
  return (
    <header className="w-full border-b border-gray-200/70 bg-white/80 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gray-900 text-amber-200 flex items-center justify-center shadow-xs">
            <Tag className="w-4 h-4" />
          </div>
          <div>
            <span className="font-brand font-black text-base text-gray-900 tracking-wider">
              DISCOUNT<span className="text-[#8c5825]">CODE</span>
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] font-bold uppercase bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">
              2026 DROPS
            </span>
          </div>
        </div>

        {/* Action button & Status */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-600 bg-gray-100/80 px-2.5 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>SSL Secured</span>
          </div>

          <button
            type="button"
            onClick={onOpenTester}
            className="text-xs font-bold text-gray-800 hover:text-black bg-gray-100 hover:bg-gray-200/80 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-gray-500" />
            <span>Check Code</span>
          </button>
        </div>
      </div>
    </header>
  );
};
