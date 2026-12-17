import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';

export function ServicesPage() {
  usePageSeo(
    `Remodeling & Interior Design Services | ${BRAND_INFO.name}`,
    `Explore kitchen remodeling, bathroom renovations, whole-home remodels, additions, and interior design services in ${BRAND_INFO.cityState}.`
  );

  const remodelingServices = SERVICES.filter((s) => s.category === 'Remodeling');
  const designServices = SERVICES.filter((s) => s.category === 'Interior Design');

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Services' }]} />

        <div className="max-w-3xl mb-12">
          <p className="text-sm font-medium text-[#C2603B] mb-2">Design &amp; Construction Services</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-4">
            Every Room, Thoughtfully Reimagined
          </h1>
          <p className="text-base sm:text-lg text-[#7A7268] leading-relaxed">
            Whether you are opening up a kitchen wall, crafting a limestone spa bath, or furnishing an
            entire home, every project includes transparent USD ranges, 3D visualization, and dedicated supervision.
          </p>
        </div>

        {/* Remodeling Section */}
        <section className="mb-16">
          <div className="flex items-baseline justify-between border-b border-[#D9D4C7] pb-3 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F]">
              Design-Build Remodeling
            </h2>
            <span className="text-xs text-[#7A7268]">Licensed, Bonded &amp; Permitted</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {remodelingServices.map((service) => (
              <article
                key={service.slug}
                className="group rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] overflow-hidden flex flex-col"
              >
                <SiteImage
                  src={service.heroImage}
                  alt={service.title}
                  zoomOnHover
                  containerClassName="aspect-[16/10]"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-[#7A7268] mb-2 tabular-nums">
                    {service.priceRange} · {service.timeline}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#3B4A2F] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#7A7268] leading-relaxed mb-4">{service.summary}</p>
                  <ul className="space-y-1.5 text-xs text-[#2E2A26] mb-6 flex-1">
                    {service.included.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C2603B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3B4A2F] hover:bg-[#2B3822] text-[#F7F3EC] text-sm font-medium py-3 px-4 transition-colors"
                  >
                    <span>View {service.shortTitle} Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interior Design Section */}
        <section>
          <div className="flex items-baseline justify-between border-b border-[#D9D4C7] pb-3 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F]">
              Interior Design &amp; Styling Studio
            </h2>
            <Link to="/interior-design" className="text-xs font-medium text-[#C2603B] hover:underline">
              Take the Design Style Quiz
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {designServices.map((service) => (
              <article
                key={service.slug}
                className="group rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] overflow-hidden flex flex-col"
              >
                <SiteImage
                  src={service.heroImage}
                  alt={service.title}
                  zoomOnHover
                  containerClassName="aspect-[16/10]"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-[#7A7268] mb-2 tabular-nums">
                    {service.priceRange} · {service.timeline}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#3B4A2F] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#7A7268] leading-relaxed mb-4 flex-1">
                    {service.summary}
                  </p>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3 px-4 transition-colors"
                  >
                    <span>Explore {service.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
