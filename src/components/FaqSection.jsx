import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/schoolData';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#F3EBF7] section-space border-t border-[#C9A0DC]/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <p className="eyebrow mb-2.5">Questions &amp; Answers</p>
          <h2 className="heading-section text-[#853DA6]">Frequently Asked Questions</h2>
        </div>

        <div className="flex flex-col gap-3.5">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-colors duration-200 overflow-hidden bg-white ${
                  isOpen
                    ? 'border-[#C9A0DC]/60 shadow-[var(--shadow-card)]'
                    : 'border-[#C9A0DC]/35 hover:border-[#C9A0DC]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full px-5 py-5 sm:px-7 sm:py-6 flex items-center justify-between text-left gap-4"
                >
                  <span className="text-base sm:text-lg font-serif font-bold text-[#2E193B] leading-snug">
                    {faq.q}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-[#853DA6] text-white rotate-180'
                        : 'bg-[#F3EBF7] text-[#2E193B]'
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>
                <div className="accordion-panel" data-open={isOpen}>
                  <div className="accordion-inner">
                    <div className="px-5 pb-5 sm:px-7 sm:pb-6 pt-3.5 text-[#2E193B]/80 leading-relaxed text-sm sm:text-base border-t border-[#C9A0DC]/25">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
