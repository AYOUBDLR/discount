import React, { useState } from 'react';
import { ShieldCheck, HelpCircle, FileText, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  return (
    <>
      <footer className="w-full border-t border-gray-200/80 bg-white py-8 px-4 text-xs text-gray-500 mt-16">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-brand font-bold text-gray-800 tracking-wider">
              DISCOUNT CODE REWARDS
            </span>
            <span>• © {new Date().getFullYear()} All Rights Reserved</span>
          </div>

          <div className="flex items-center gap-5 text-gray-600 font-medium">
            <button 
              onClick={() => setActiveModal('terms')}
              className="hover:text-gray-900 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => setActiveModal('privacy')}
              className="hover:text-gray-900 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <a 
              href="#faq-section" 
              className="hover:text-gray-900 transition-colors"
            >
              Help &amp; FAQ
            </a>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center mt-6 text-[11px] text-gray-400 leading-relaxed">
          Disclaimer: This promotional discount reward platform is an independent distribution portal. Trademarks, brand names, and logos belong to their respective owners. Promotions are limited in quantity and subject to sponsor availability.
        </div>
      </footer>

      {/* Terms / Privacy Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white max-w-md w-full rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-gray-900 text-base">
                {activeModal === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
              </h3>
              <button 
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-900 text-sm font-bold"
              >
                ✕
              </button>
            </div>
            <div className="text-xs text-gray-600 space-y-2 max-h-60 overflow-y-auto leading-relaxed">
              {activeModal === 'terms' ? (
                <>
                  <p>1. <strong>Eligibility:</strong> Promotional discount codes are available to eligible participants. Limit 3 unique claims per 24-hour cycle per IP.</p>
                  <p>2. <strong>Redemption:</strong> Voucher codes must be entered on authorized redemption endpoints (such as Call of Duty Account Redemption, Steam, PlayStation Network, Xbox Store, or designated retail checkouts).</p>
                  <p>3. <strong>Availability:</strong> Codes are allocated on a first-come, first-served basis according to partner sponsor allocations.</p>
                </>
              ) : (
                <>
                  <p>1. <strong>Data Collection:</strong> We respect your privacy. No sensitive personal payment data is collected during the discount claiming workflow.</p>
                  <p>2. <strong>Security:</strong> All cryptographic tokens and promo vouchers are secured with SSL 256-bit encryption.</p>
                  <p>3. <strong>Cookies &amp; Analytics:</strong> Session storage is solely used to preserve your unlocked voucher timer and prevent duplicate robot requests.</p>
                </>
              )}
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
