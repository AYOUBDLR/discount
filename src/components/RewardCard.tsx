import React from 'react';
import { Tag, Sparkles, ArrowRight, ShoppingBag, CheckCircle2, ChevronRight } from 'lucide-react';
import { RewardOption } from '../types';

interface RewardCardProps {
  selectedReward: RewardOption;
  onSelectReward: (reward: RewardOption) => void;
  availableRewards: RewardOption[];
  onClaim: () => void;
}

export const RewardCard: React.FC<RewardCardProps> = ({
  selectedReward,
  onSelectReward,
  availableRewards,
  onClaim
}) => {
  return (
    <div className="relative w-full max-w-xl mx-auto pt-6">
      {/* Top Floating Badge matching Screenshot 1 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
        <div className="w-13 h-13 bg-[#1e1c1a] rounded-2xl flex items-center justify-center text-amber-100 shadow-lg border border-black/10 transition-transform hover:scale-105">
          <Tag className="w-6 h-6 rotate-12 text-amber-200 fill-amber-200/20" />
        </div>
      </div>

      {/* Main White Card Container */}
      <div 
        id="main-reward-card"
        className="bg-white rounded-3xl sm:rounded-[32px] border border-gray-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)] pt-12 pb-8 px-6 sm:px-10 relative overflow-hidden"
      >
        {/* Brand Name matching Screenshot typography style */}
        <div className="text-center pt-2 pb-4">
          <h1 className="font-brand text-2xl sm:text-3xl font-extrabold text-[#231f20] tracking-[0.25em] uppercase">
            {selectedReward.brandName}
          </h1>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] font-medium text-gray-500 mt-1">
            EXCLUSIVE PROMOTION VAULT
          </p>
        </div>

        {/* Divider with Blue Diamond Sparkle Icon */}
        <div className="relative flex items-center justify-center my-4">
          <div className="w-full border-t border-gray-200/70" />
          <div className="absolute bg-white px-3">
            <div className="w-7 h-7 bg-[#2563eb] rounded-md rotate-45 flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-white -rotate-45" />
            </div>
          </div>
        </div>

        {/* Main Heading & Subtitle matching Screenshot */}
        <div className="text-center mt-6 mb-6">
          <h2 className="text-3xl sm:text-4xl font-black text-[#1c1d1f] tracking-tight">
            Earn Your Reward
          </h2>
          <div className="mt-2 text-lg sm:text-xl font-bold text-[#8c5825]">
            Receive a {selectedReward.rewardValue}!
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-md mx-auto leading-relaxed">
            Follow these simple steps to <span className="font-semibold text-[#8c5825]">claim your {selectedReward.rewardValue}</span>!
          </p>
        </div>

        {/* Reward Selector Chips / Tabs */}
        <div className="mb-6">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2 text-center">
            Select Your Preferred Discount Code & Reward
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {availableRewards.slice(0, 6).map((opt) => {
              const isSelected = opt.id === selectedReward.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectReward(opt)}
                  className={`py-2 px-2.5 rounded-xl border text-left transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-amber-50/50 border-[#8c5825] shadow-xs ring-1 ring-[#8c5825]'
                      : 'bg-gray-50/60 border-gray-200 hover:bg-gray-100/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-gray-600 truncate">
                      {opt.brandName}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8c5825] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs font-bold text-gray-900 truncate mt-0.5">
                    {opt.rewardValue}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered Steps matching Screenshot 1 */}
        <div className="space-y-2.5 mb-8">
          <div className="bg-[#f8f9fa] rounded-2xl p-4 flex items-center gap-3.5 border border-gray-100/80 shadow-2xs">
            <div className="w-7 h-7 rounded-full bg-[#1c1d1f] text-white font-bold text-xs flex items-center justify-center shrink-0">
              1
            </div>
            <p className="font-bold text-sm text-[#1c1d1f]">
              Click on &quot;Start Now&quot;
            </p>
          </div>

          <div className="bg-[#f8f9fa] rounded-2xl p-4 flex items-center gap-3.5 border border-gray-100/80 shadow-2xs">
            <div className="w-7 h-7 rounded-full bg-[#1c1d1f] text-white font-bold text-xs flex items-center justify-center shrink-0">
              2
            </div>
            <p className="font-bold text-sm text-[#1c1d1f]">
              Complete quick sponsor check to allocate voucher
            </p>
          </div>

          <div className="bg-[#f8f9fa] rounded-2xl p-4 flex items-center gap-3.5 border border-gray-100/80 shadow-2xs">
            <div className="w-7 h-7 rounded-full bg-[#1c1d1f] text-white font-bold text-xs flex items-center justify-center shrink-0">
              3
            </div>
            <p className="font-bold text-sm text-[#1c1d1f]">
              Instantly unlock &amp; apply your Student Discount Code
            </p>
          </div>
        </div>

        {/* Big CTA Button matching Screenshot 1 & 2 */}
        <div className="space-y-4">
          <button
            type="button"
            id="start-now-btn"
            onClick={onClaim}
            className="w-full py-4 sm:py-4.5 px-6 rounded-full bg-[#3b2314] hover:bg-[#28170c] active:scale-[0.99] text-white font-black text-base sm:text-[17px] tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 cursor-pointer group text-center"
          >
            <ShoppingBag className="w-5 h-5 text-amber-200" />
            <span>START NOW</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Legal / Promotion Disclaimer matching Screenshot 2 */}
          <div className="text-center space-y-1">
            <p className="text-xs font-bold text-[#8c5825]">
              Limited time promotion · Terms apply
            </p>
            <p className="text-[11px] text-gray-600 max-w-sm mx-auto leading-tight">
              This promotion is not sponsored, endorsed, or affiliated with {selectedReward.brandName} or respective trademark owners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
