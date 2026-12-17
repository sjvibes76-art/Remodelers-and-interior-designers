import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { BRAND_INFO, FAQ_ITEMS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageSeo } from '../components/SeoHead';

export function FaqPage() {
  usePageSeo(
    `Remodeling Frequently Asked Questions | ${BRAND_INFO.name}`,
    `Answers on remodeling timelines, city permits, fixed-price contracts, change orders, living at home, and our 2-year workmanship warranty.`
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'FAQ' }]} />
          <p className="text-sm font-medium text-[#C2603B] mb-2">Common Questions</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#7A7268]">
            Everything homeowners ask before starting a kitchen, bathroom, or whole-home remodel.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/45 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-[#EDE6DA]/70 transition-colors"
                >
                  <div>
                    <span className="block text-xs text-[#C2603B] font-medium mb-1">
                      {item.category}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-semibold text-[#3B4A2F]">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#3B4A2F] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#2E2A26] leading-relaxed border-t border-[#D9D4C7]/60">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold">Still Have a Specific Question?</h2>
            <p className="text-sm text-[#F7F3EC]/85 mt-1">
              Talk directly with a project planner or visit our showroom.
            </p>
          </div>
          <Link
            to="/contact"
            className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3 whitespace-nowrap shrink-0"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </div>
  );
}
