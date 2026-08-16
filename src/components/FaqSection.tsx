import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FaqItem } from '../types';
import { FAQ_ITEMS } from '../data/mockData';

export const FaqSection: React.FC = () => {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'faq-1': false,
    'faq-2': false,
  });

  const toggleFaq = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="faq-section" className="w-full max-w-xl mx-auto mt-10 mb-12">
      {/* Header matching screenshot with icon and bold font */}
      <div className="flex items-center gap-2.5 mb-6 px-1">
        <div className="w-8 h-8 rounded-full border border-gray-900 flex items-center justify-center text-gray-900 bg-white shadow-xs">
          <HelpCircle className="w-5 h-5 stroke-[2.2]" />
        </div>
        <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#1c1d1f] tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      {/* Accordion List */}
      <div className="space-y-3.5">
        {FAQ_ITEMS.map((item: FaqItem) => {
          const isOpen = !!openItems[item.id];
          return (
            <div
              key={item.id}
              id={`faq-item-${item.id}`}
              className="bg-white rounded-2xl border border-gray-100 shadow-xs transition-all duration-200 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleFaq(item.id)}
                className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 focus:outline-hidden group cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="font-bold text-[16px] sm:text-[17px] text-[#0052cc] group-hover:text-[#0747a6] transition-colors leading-snug">
                  {item.question}
                </span>
                <div className="w-8 h-8 rounded-full bg-blue-50/80 group-hover:bg-blue-100/80 flex items-center justify-center shrink-0 transition-colors">
                  <ChevronDown
                    className={`w-5 h-5 text-[#0052cc] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-50 animate-in fade-in duration-200">
                  <p className="whitespace-pre-line font-normal">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
