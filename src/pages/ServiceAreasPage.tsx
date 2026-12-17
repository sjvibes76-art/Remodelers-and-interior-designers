import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { BRAND_INFO, SERVICE_AREAS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageSeo } from '../components/SeoHead';

export function ServiceAreasPage() {
  usePageSeo(
    `Areas We Serve & ZIP Codes | ${BRAND_INFO.name}`,
    `Residential remodeling and interior design across Austin, Westlake Hills, Tarrytown, Mueller, Lakeway, and Dripping Springs.`
  );

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Service Areas' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Local Permitting &amp; Showroom Reach</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-4">
              Communities &amp; ZIP Codes We Serve
            </h1>
            <p className="text-base sm:text-lg text-[#7A7268] leading-relaxed">
              Our design-build crews work daily throughout {BRAND_INFO.serviceRegionSummary}. For
              clients outside Central Texas, our virtual E-Design Studio serves homes nationwide.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS.map((area) => (
            <article
              key={area.city}
              className="rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#C2603B]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-medium">Active Build Zone</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">{area.city}</h2>
                <p className="text-sm font-medium text-[#2E2A26]">{area.neighborhoods}</p>
                <p className="text-sm text-[#7A7268] leading-relaxed">{area.note}</p>
              </div>

              <div className="pt-3 border-t border-[#D9D4C7] text-xs text-[#7A7268] tabular-nums">
                <span className="font-medium text-[#3B4A2F]">ZIP Codes: </span>
                {area.zips.join(', ')}
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold">Not Sure If Your Home Is Within Range?</h2>
            <p className="text-sm text-[#F7F3EC]/85 mt-1">
              Enter your ZIP code in our consultation form or ask about nationwide E-Design.
            </p>
          </div>
          <Link
            to="/consultation"
            className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3 whitespace-nowrap shrink-0"
          >
            Check Availability
          </Link>
        </div>
      </div>
    </div>
  );
}
