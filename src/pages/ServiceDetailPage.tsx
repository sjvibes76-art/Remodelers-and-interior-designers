import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Clock, DollarSign } from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  usePageSeo(
    `${service.title} | ${BRAND_INFO.name}`,
    `${service.summary} Typical timeline: ${service.timeline}. Investment range: ${service.priceRange}.`
  );

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Services', to: '/services' },
            { label: service.title },
          ]}
        />

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-10">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-medium text-[#C2603B]">{service.category}</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] leading-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#7A7268] leading-relaxed">{service.summary}</p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-[12px] bg-[#EDE6DA] border border-[#D9D4C7] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#7A7268] mb-1">
                  <DollarSign className="w-3.5 h-3.5 text-[#C2603B]" />
                  <span>Typical Investment</span>
                </div>
                <p className="font-display text-lg font-semibold text-[#3B4A2F] tabular-nums">
                  {service.priceRange}
                </p>
              </div>
              <div className="rounded-[12px] bg-[#EDE6DA] border border-[#D9D4C7] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#7A7268] mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#C2603B]" />
                  <span>Typical Build Timeline</span>
                </div>
                <p className="font-display text-lg font-semibold text-[#3B4A2F] tabular-nums">
                  {service.timeline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={`/consultation?service=${encodeURIComponent(service.title)}`}
                className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3.5 transition-colors"
              >
                Book a {service.shortTitle} Consultation
              </Link>
              <Link
                to="/tools"
                className="rounded-[12px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-[#3B4A2F] text-sm font-medium px-5 py-3.5 transition-colors"
              >
                Estimate Cost
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SiteImage
              src={service.heroImage}
              alt={service.title}
              containerClassName="rounded-[12px] h-full min-h-[320px] border border-[#D9D4C7]"
            />
          </div>
        </div>

        {/* In-Page Anchor Navigation */}
        <nav
          aria-label="Service sections"
          className="flex flex-wrap gap-4 border-y border-[#D9D4C7] py-4 mb-12 text-sm font-medium text-[#3B4A2F]"
        >
          <a href="#included" className="hover:text-[#C2603B]">What&rsquo;s Included</a>
          <span className="text-[#D9D4C7]" aria-hidden="true">/</span>
          <a href="#investment" className="hover:text-[#C2603B]">Timeline &amp; Investment</a>
          <span className="text-[#D9D4C7]" aria-hidden="true">/</span>
          <a href="#process" className="hover:text-[#C2603B]">Step-by-Step Process</a>
          <span className="text-[#D9D4C7]" aria-hidden="true">/</span>
          <a href="#faq" className="hover:text-[#C2603B]">Service FAQs</a>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-14">
            {/* What's Included */}
            <section id="included" className="scroll-mt-24">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F] mb-5">
                What&rsquo;s Included in Your Scope
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.included.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] p-4"
                  >
                    <Check className="w-4 h-4 text-[#C2603B] shrink-0 mt-1" />
                    <span className="text-sm text-[#2E2A26] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Timeline & Investment */}
            <section id="investment" className="scroll-mt-24 rounded-[12px] bg-[#EDE6DA] border border-[#D9D4C7] p-7">
              <h2 className="font-display text-2xl font-semibold text-[#3B4A2F] mb-3">
                Timeline &amp; Investment Expectations
              </h2>
              <p className="text-sm text-[#2E2A26] leading-relaxed mb-4">
                Most {service.title.toLowerCase()} engagements range between{' '}
                <strong className="tabular-nums">{service.priceRange}</strong> and require{' '}
                <strong className="tabular-nums">{service.timeline}</strong> on site after design
                sign-off and permit issuance. Final investment is determined by structural wall
                modifications, cabinetry construction, stone species, and plumbing fixture selections—locked
                inside your fixed-price contract prior to demolition.
              </p>
              <Link
                to="/process-pricing"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2603B] hover:underline"
              >
                <span>View Detailed Pricing Factors</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>

            {/* Process */}
            <section id="process" className="scroll-mt-24">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F] mb-5">
                How We Deliver Your {service.shortTitle} Project
              </h2>
              <div className="space-y-4">
                {service.processSteps.map((step, i) => (
                  <div
                    key={step.title}
                    className="flex gap-4 rounded-[12px] border border-[#D9D4C7] bg-white/60 p-5"
                  >
                    <span className="font-display text-xl font-semibold text-[#C2603B] tabular-nums">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#3B4A2F]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#7A7268] mt-1">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section id="faq" className="scroll-mt-24">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F] mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {service.faqs.map((faq) => (
                  <div key={faq.q} className="rounded-[12px] border border-[#D9D4C7] p-5 bg-[#EDE6DA]/40">
                    <h3 className="font-display text-lg font-semibold text-[#3B4A2F] mb-2">{faq.q}</h3>
                    <p className="text-sm text-[#7A7268] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-6 space-y-4">
              <h3 className="font-display text-xl font-semibold">Ready to Plan?</h3>
              <p className="text-sm text-[#F7F3EC]/85 leading-relaxed">
                Get a complimentary walkthrough, 3D concept discussion, and ballpark investment range.
              </p>
              <Link
                to={`/consultation?service=${encodeURIComponent(service.title)}`}
                className="block text-center rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3 px-4 transition-colors"
              >
                Request Free Consultation
              </Link>
              <a
                href={BRAND_INFO.phoneHref}
                className="block text-center rounded-[12px] border border-[#F7F3EC]/30 hover:bg-[#F7F3EC]/10 text-sm font-medium py-2.5 px-4 transition-colors tabular-nums"
              >
                Call {BRAND_INFO.phoneDisplay}
              </a>
            </div>

            <div className="rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/50 p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#3B4A2F]">Related Services</h3>
              <ul className="space-y-2.5">
                {otherServices.map((other) => (
                  <li key={other.slug}>
                    <Link
                      to={`/services/${other.slug}`}
                      className="flex items-center justify-between text-sm text-[#2E2A26] hover:text-[#C2603B]"
                    >
                      <span>{other.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
