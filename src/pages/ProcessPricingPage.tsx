import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_INFO, PACKAGES, PROCESS_STEPS, SERVICES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageSeo } from '../components/SeoHead';

const COST_FACTORS = [
  {
    title: 'Structural & Layout Changes',
    detail:
      'Removing load-bearing walls, installing recessed steel/LVL headers, and relocating main plumbing stacks add engineering and framing scope compared to keeping an existing footprint.',
  },
  {
    title: 'Cabinetry & Millwork Grade',
    detail:
      'Semi-custom framed cabinetry offers tremendous value, while bespoke rift-sawn white oak inset cabinetry, paneled appliances, and curved plaster hoods require artisan shop hours.',
  },
  {
    title: 'Natural Stone & Handmade Tile',
    detail:
      'Porcelain and standard quartz keep material budgets lean; honed Taj Mahal quartzite, soapstone, and hand-mitered Moroccan zellige tile require specialized fabrication.',
  },
  {
    title: 'Mechanical, Electrical & Permitting',
    detail:
      'Older homes frequently benefit from dedicated 200-amp service panels, PEX repiping, and energy-code spray foam insulation uncovered during pre-construction inspections.',
  },
];

export function ProcessPricingPage() {
  usePageSeo(
    `Remodeling Process & Transparent Pricing | ${BRAND_INFO.name}`,
    `See our 5-step design-build process, starting-at USD remodeling investment ranges, cost drivers, and service packages.`
  );

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div>
          <Breadcrumbs items={[{ label: 'Process & Pricing' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Clarity Before Construction</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-4">
              Our Process &amp; Transparent Pricing Guide
            </h1>
            <p className="text-base sm:text-lg text-[#7A7268] leading-relaxed">
              Every home is unique, but remodeling budgets should never be a mystery. Below are real
              2026 starting investment ranges in USD, how our fixed-price process works, and our three engagement tiers.
            </p>
          </div>
        </div>

        {/* 5-Step Process */}
        <section>
          <h2 className="font-display text-3xl font-semibold text-[#3B4A2F] mb-8">
            Five Structured Phases From Sketch to Warranty
          </h2>
          <div className="space-y-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-2 flex items-baseline gap-3">
                  <span className="font-display text-3xl font-semibold text-[#C2603B] tabular-nums">
                    {step.step}
                  </span>
                  <span className="text-xs font-medium text-[#7A7268]">{step.timeline}</span>
                </div>
                <div className="md:col-span-3">
                  <h3 className="font-display text-xl font-semibold text-[#3B4A2F]">{step.title}</h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm text-[#2E2A26] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Starting-At Investment Ranges */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#3B4A2F]">
                Typical Investment Ranges (USD)
              </h2>
              <p className="text-sm text-[#7A7268] mt-1">
                Includes design, permitting, licensed labor, and standard materials.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2603B] hover:underline"
            >
              <span>Calculate Your Specific Room</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-[12px] border border-[#D9D4C7] overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#3B4A2F] text-[#F7F3EC] text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-5 font-medium">Project Scope</th>
                    <th className="py-3.5 px-5 font-medium">Starting At</th>
                    <th className="py-3.5 px-5 font-medium">Full Typical Range</th>
                    <th className="py-3.5 px-5 font-medium">Estimated Timeline</th>
                    <th className="py-3.5 px-5 font-medium text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9D4C7] text-sm">
                  {SERVICES.map((svc) => (
                    <tr key={svc.slug} className="hover:bg-[#F7F3EC]/70">
                      <td className="py-4 px-5 font-medium text-[#3B4A2F]">{svc.title}</td>
                      <td className="py-4 px-5 font-semibold text-[#C2603B] tabular-nums">
                        {svc.startingAt}
                      </td>
                      <td className="py-4 px-5 text-[#2E2A26] tabular-nums">{svc.priceRange}</td>
                      <td className="py-4 px-5 text-[#7A7268] tabular-nums">{svc.timeline}</td>
                      <td className="py-4 px-5 text-right">
                        <Link
                          to={`/services/${svc.slug}`}
                          className="text-xs font-medium text-[#3B4A2F] hover:text-[#C2603B] underline"
                        >
                          Scope Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* What Affects Cost */}
        <section>
          <h2 className="font-display text-3xl font-semibold text-[#3B4A2F] mb-6">
            What Affects Your Remodeling Investment?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COST_FACTORS.map((factor) => (
              <div
                key={factor.title}
                className="rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] p-6"
              >
                <h3 className="font-display text-xl font-semibold text-[#3B4A2F] mb-2">
                  {factor.title}
                </h3>
                <p className="text-sm text-[#7A7268] leading-relaxed">{factor.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 Package Cards */}
        <section>
          <h2 className="font-display text-3xl font-semibold text-[#3B4A2F] mb-8">
            Choose Your Engagement Package
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-[12px] p-7 flex flex-col border ${
                  pkg.highlighted
                    ? 'bg-[#3B4A2F] text-[#F7F3EC] border-[#3B4A2F]'
                    : 'bg-[#EDE6DA]/60 text-[#2E2A26] border-[#D9D4C7]'
                }`}
              >
                <p
                  className={`text-xs font-medium mb-2 ${
                    pkg.highlighted ? 'text-[#E9D3C6]' : 'text-[#C2603B]'
                  }`}
                >
                  {pkg.badge}
                </p>
                <h3
                  className={`font-display text-2xl font-semibold mb-1 ${
                    pkg.highlighted ? 'text-[#F7F3EC]' : 'text-[#3B4A2F]'
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`text-sm font-medium mb-4 tabular-nums ${
                    pkg.highlighted ? 'text-[#E9D3C6]' : 'text-[#7A7268]'
                  }`}
                >
                  {pkg.startingPrice}
                </p>
                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    pkg.highlighted ? 'text-[#F7F3EC]/85' : 'text-[#7A7268]'
                  }`}
                >
                  {pkg.idealFor}
                </p>
                <ul className="space-y-2.5 text-sm flex-1 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.highlighted ? 'text-[#E9D3C6]' : 'text-[#C2603B]'
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/consultation?package=${encodeURIComponent(pkg.name)}`}
                  className={`rounded-[12px] text-center text-sm font-medium py-3 px-4 transition-colors ${
                    pkg.highlighted
                      ? 'bg-[#C2603B] hover:bg-[#A84E2D] text-white'
                      : 'bg-[#3B4A2F] hover:bg-[#2B3822] text-[#F7F3EC]'
                  }`}
                >
                  Request a Quote
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
