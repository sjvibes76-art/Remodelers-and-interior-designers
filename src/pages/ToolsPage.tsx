import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, CheckSquare, Printer, RotateCcw, Square } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  estimateRemodelCost,
  formatUsd,
  type FinishLevel,
  type RoomType,
} from '../utils/remodelLogic';
import { usePageSeo } from '../components/SeoHead';

const CHECKLIST_GROUPS = [
  {
    phase: 'Phase 1 · Vision & Budget Alignment',
    items: [
      'Define must-have functional fixes vs. nice-to-have cosmetic upgrades',
      'Establish realistic target investment range plus 10% contingency reserve',
      'Save 8–12 inspiration room photos showing cabinetry, stone, and lighting moods',
      'Verify HOA architectural rules or historic district overlay requirements',
    ],
  },
  {
    phase: 'Phase 2 · Design & Material Selection',
    items: [
      'Approve laser-measured floor plan and 3D perspective renderings',
      'Select appliance sizes upfront (range width, panel-ready fridge, hood CFM)',
      'Reserve natural stone slabs, cabinetry finishes, tile, and plumbing trim',
      'Confirm electrical outlets, under-cabinet lighting, and dimmer zones',
    ],
  },
  {
    phase: 'Phase 3 · Pre-Construction Readiness',
    items: [
      'Review line-by-line fixed-price contract and milestone payment schedule',
      'Prepare temporary kitchenette or spare bathroom routine during active build',
      'Clear adjoining hallways and designate contractor material staging zone',
      'Confirm pet safety and lockbox/keypad site access with your project manager',
    ],
  },
];

export function ToolsPage() {
  usePageSeo(
    `Remodel Cost Estimator & Planning Checklist | ${BRAND_INFO.name}`,
    `Calculate an instant USD remodeling investment estimate by room, square footage, and finish tier, and print our homeowner planning checklist.`
  );

  const [roomType, setRoomType] = useState<RoomType>('kitchen');
  const [sqft, setSqft] = useState<number>(220);
  const [finishLevel, setFinishLevel] = useState<FinishLevel>('signature');

  const estimate = estimateRemodelCost({ roomType, sqft, finishLevel });

  const [checkedItems, setCheckedItems] = useState<string[]>([
    CHECKLIST_GROUPS[0].items[0],
  ]);

  const totalChecklistCount = CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  const toggleItem = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="no-print">
          <Breadcrumbs items={[{ label: 'Planning Tools' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Interactive Planning Tools</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-3">
              Remodel Cost Estimator &amp; Printable Checklist
            </h1>
            <p className="text-base sm:text-lg text-[#7A7268]">
              Model realistic Central Texas design-build budgets in seconds, then track every
              pre-construction milestone with our printable planning guide.
            </p>
          </div>
        </div>

        {/* 1. REMODEL COST ESTIMATOR */}
        <section className="rounded-[12px] bg-[#EDE6DA]/70 border border-[#D9D4C7] p-6 sm:p-10 no-print">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-[#3B4A2F]">
                <Calculator className="w-5 h-5 text-[#C2603B]" />
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Remodel Cost Estimator
                </h2>
              </div>

              <div>
                <p className="text-sm font-medium text-[#3B4A2F] mb-2">1. Select Room or Scope</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      ['kitchen', 'Kitchen'],
                      ['bathroom', 'Bathroom'],
                      ['whole-home', 'Whole Home'],
                      ['basement', 'Basement'],
                      ['addition', 'Addition / ADU'],
                    ] as [RoomType, string][]
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setRoomType(val);
                        if (val === 'bathroom') setSqft(110);
                        else if (val === 'kitchen') setSqft(220);
                        else if (val === 'whole-home') setSqft(1800);
                        else if (val === 'basement') setSqft(700);
                        else setSqft(450);
                      }}
                      className={`px-3.5 py-2.5 rounded-[10px] border text-sm font-medium transition-colors ${
                        roomType === val
                          ? 'bg-[#3B4A2F] text-[#F7F3EC] border-[#3B4A2F]'
                          : 'bg-white text-[#2E2A26] border-[#D9D4C7] hover:bg-[#F7F3EC]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="tool-sqft" className="text-sm font-medium text-[#3B4A2F]">
                    2. Approximate Area (Sq Ft)
                  </label>
                  <span className="font-display text-lg font-semibold text-[#C2603B] tabular-nums">
                    {sqft.toLocaleString()} sq ft
                  </span>
                </div>
                <input
                  id="tool-sqft"
                  type="range"
                  min={50}
                  max={3500}
                  step={10}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  className="w-full accent-[#C2603B]"
                />
                <div className="flex justify-between text-xs text-[#7A7268] tabular-nums mt-1">
                  <span>50 sq ft</span>
                  <span>1,750 sq ft</span>
                  <span>3,500 sq ft</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-[#3B4A2F] mb-2">3. Finish &amp; Craft Tier</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      ['essential', 'Essential', 'Refreshed layout, quartz & semi-custom cabinets'],
                      ['signature', 'Signature', 'Custom oak/inset millwork, natural stone & zellige'],
                      ['bespoke', 'Bespoke', 'Structural openings, custom steel & luxury appliances'],
                    ] as [FinishLevel, string, string][]
                  ).map(([val, title, desc]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setFinishLevel(val)}
                      className={`text-left rounded-[12px] p-4 border transition-colors ${
                        finishLevel === val
                          ? 'bg-[#3B4A2F] text-[#F7F3EC] border-[#3B4A2F]'
                          : 'bg-white text-[#2E2A26] border-[#D9D4C7] hover:bg-[#F7F3EC]'
                      }`}
                    >
                      <p className="font-display text-base font-semibold">{title}</p>
                      <p
                        className={`text-xs mt-1 ${
                          finishLevel === val ? 'text-[#F7F3EC]/80' : 'text-[#7A7268]'
                        }`}
                      >
                        {desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Result Card */}
            <div className="lg:col-span-5 rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-7 space-y-5">
              <p className="text-xs font-medium text-[#E9D3C6]">Estimated Design-Build Investment</p>
              <div className="font-display text-3xl sm:text-4xl font-semibold tabular-nums">
                {formatUsd(estimate.minCost)} – {formatUsd(estimate.maxCost)}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#F7F3EC]/15 text-sm">
                <div>
                  <p className="text-xs text-[#F7F3EC]/70">Estimated Construction</p>
                  <p className="font-semibold tabular-nums mt-0.5">
                    {estimate.timelineWeeksMin}–{estimate.timelineWeeksMax} Weeks
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#F7F3EC]/70">Estimated Cost / Sq Ft</p>
                  <p className="font-semibold tabular-nums mt-0.5">
                    ${estimate.costPerSqFtMin}–${estimate.costPerSqFtMax} / sq ft
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#F7F3EC]/75 leading-relaxed">
                Includes architectural 3D design, city permits, licensed MEP trades, dedicated project
                management, and our 2-Year Workmanship Warranty.
              </p>

              <Link
                to="/consultation"
                className="block text-center rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3.5 px-5 transition-colors"
              >
                Lock In Exact Fixed-Price Proposal
              </Link>
            </div>
          </div>
        </section>

        {/* 2. PRINTABLE REMODELING PLANNING CHECKLIST */}
        <section className="rounded-[12px] bg-white border border-[#D9D4C7] p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D9D4C7]">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F]">
                Homeowner Remodeling Planning Checklist
              </h2>
              <p className="text-sm text-[#7A7268] mt-1 tabular-nums">
                {checkedItems.length} of {totalChecklistCount} steps completed
              </p>
            </div>

            <div className="flex items-center gap-3 no-print">
              <button
                type="button"
                onClick={() => setCheckedItems([])}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-xs font-medium text-[#3B4A2F] px-3.5 py-2.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#3B4A2F] hover:bg-[#2B3822] text-xs font-medium text-[#F7F3EC] px-4 py-2.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Checklist</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
            {CHECKLIST_GROUPS.map((group) => (
              <div key={group.phase} className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#3B4A2F]">
                  {group.phase}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => {
                    const checked = checkedItems.includes(item);
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => toggleItem(item)}
                          className="w-full text-left flex items-start gap-3 text-sm leading-relaxed group"
                        >
                          {checked ? (
                            <CheckSquare className="w-4 h-4 text-[#C2603B] shrink-0 mt-1" />
                          ) : (
                            <Square className="w-4 h-4 text-[#7A7268] shrink-0 mt-1 group-hover:text-[#3B4A2F]" />
                          )}
                          <span className={checked ? 'line-through text-[#7A7268]' : 'text-[#2E2A26]'}>
                            {item}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
