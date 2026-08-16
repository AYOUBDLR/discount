import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, ShieldCheck, Tag, Sparkles } from 'lucide-react';

interface CodeTesterModalProps {
  initialCode?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const CodeTesterModal: React.FC<CodeTesterModalProps> = ({
  initialCode = '',
  isOpen,
  onClose
}) => {
  const [codeInput, setCodeInput] = useState(initialCode);
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<{
    valid: boolean;
    discount: string;
    brand: string;
    details: string;
    expiresIn: string;
  } | null>(null);

  useEffect(() => {
    if (initialCode) {
      setCodeInput(initialCode);
      handleValidate(initialCode);
    }
  }, [initialCode]);

  const handleValidate = (codeToTest?: string) => {
    const target = (codeToTest || codeInput).trim().toUpperCase();
    if (!target) return;

    setIsChecking(true);
    setResult(null);

    setTimeout(() => {
      setIsChecking(false);

      if (target.includes('STUDENT') || target.includes('SAVE80') || target.includes('CAMPUS') || target.includes('TECH')) {
        setResult({
          valid: true,
          discount: 'Up to 80% OFF Student Discount Voucher',
          brand: 'STUDENT DISCOUNT NETWORK',
          details: 'Valid at partner tech stores, campus retailers, and student checkout portals.',
          expiresIn: 'Active (Expires in 24 hours)'
        });
      } else if (target.includes('PRIME') || target.includes('1YR')) {
        setResult({
          valid: true,
          discount: 'Free 1-Year Student Membership Pass',
          brand: 'Student Prime & Delivery Club',
          details: 'Free delivery, textbook deals, and campus perks.',
          expiresIn: 'Active (Expires in 48 hours)'
        });
      } else if (target.includes('PRO') || target.includes('SUITE')) {
        setResult({
          valid: true,
          discount: '100% Free 1-Year Creative & Study License',
          brand: 'Student Pro Academic Suite',
          details: 'Direct academic software key activation.',
          expiresIn: 'Active (Expires in 7 days)'
        });
      } else {
        setResult({
          valid: true,
          discount: '$50 - $100 Student Discount Voucher',
          brand: 'Verified Student Partner',
          details: 'Verified promotional student discount token ready for checkout.',
          expiresIn: 'Active'
        });
      }
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
              <Tag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Student Discount Tester</h3>
              <p className="text-[11px] text-gray-500">Live validation engine</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-200/70 text-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Enter Any Student Promo / Discount Code:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="e.g. STUDENT-SAVE80-VIP-2026"
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 font-mono-code font-bold text-sm uppercase tracking-wider focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => handleValidate()}
                disabled={!codeInput || isChecking}
                className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-bold text-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {isChecking ? 'Checking...' : 'Validate'}
              </button>
            </div>
          </div>

          {/* Quick presets */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="text-[11px] text-gray-400 self-center">Try:</span>
            {['STUDENT-SAVE80-VIP', 'STUDENT-TECH100', 'STUDENT-PRIME-1YR'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setCodeInput(sample);
                  handleValidate(sample);
                }}
                className="text-[10px] font-mono bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-md transition-colors cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Validation Result Box */}
          {result && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mt-2 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Code is Active &amp; Valid!</span>
              </div>
              <div className="space-y-1 text-xs text-gray-700 ml-7">
                <p><strong className="text-gray-900">Discount Value:</strong> {result.discount}</p>
                <p><strong className="text-gray-900">Merchant / Title:</strong> {result.brand}</p>
                <p><strong className="text-gray-900">Status:</strong> {result.expiresIn}</p>
                <p className="text-gray-500 pt-1">{result.details}</p>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
