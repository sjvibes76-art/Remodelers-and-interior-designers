import { BRAND_INFO } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageSeo } from '../components/SeoHead';

export function LegalPage() {
  usePageSeo(
    `Legal, Privacy & Warranty Policies | ${BRAND_INFO.name}`,
    `Privacy Policy, Terms of Service, 2-Year Workmanship Warranty, and CCPA notice for ${BRAND_INFO.legalName}.`
  );

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Legal & Policies' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-3">
            Privacy, Terms &amp; Workmanship Warranty
          </h1>
          <p className="text-sm text-[#7A7268]">
            Effective Date: January 1, 2026 · {BRAND_INFO.legalName} ({BRAND_INFO.credentialsLine})
          </p>
        </div>

        <nav className="flex flex-wrap gap-4 border-y border-[#D9D4C7] py-3 text-sm font-medium text-[#3B4A2F]">
          <a href="#privacy" className="hover:text-[#C2603B]">Privacy Policy</a>
          <span className="text-[#D9D4C7]">/</span>
          <a href="#terms" className="hover:text-[#C2603B]">Terms of Service</a>
          <span className="text-[#D9D4C7]">/</span>
          <a href="#warranty" className="hover:text-[#C2603B]">Warranty Policy</a>
          <span className="text-[#D9D4C7]">/</span>
          <a href="#ccpa" className="hover:text-[#C2603B]">CCPA Notice</a>
        </nav>

        <section id="privacy" className="scroll-mt-24 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">1. Privacy Policy</h2>
          <p className="text-sm sm:text-base text-[#2E2A26] leading-relaxed">
            {BRAND_INFO.legalName} respects your privacy. Information submitted through our consultation,
            contact, career, or planning guide forms—such as your name, email address, phone number,
            property address, and project scope—is used solely to prepare remodeling proposals and
            communicate regarding your project. We never sell or rent personal information to third parties.
          </p>
        </section>

        <section id="terms" className="scroll-mt-24 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">2. Terms of Service</h2>
          <p className="text-sm sm:text-base text-[#2E2A26] leading-relaxed">
            All cost ranges, timelines, and interactive calculator outputs displayed on this website are
            good-faith planning estimates for US residential remodeling and interior design projects.
            Binding pricing, schedules, and specifications are established exclusively in a written,
            countersigned fixed-price Design-Build Agreement following on-site structural verification.
          </p>
        </section>

        <section id="warranty" className="scroll-mt-24 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
            3. 2-Year Workmanship Warranty
          </h2>
          <p className="text-sm sm:text-base text-[#2E2A26] leading-relaxed">
            We warrant all remodeling workmanship—including structural framing, cabinetry installation,
            tile setting, waterproofing membranes, plumbing rough-in, electrical trim, and finish
            carpentry—for two (2) full years from the date of Final Walkthrough sign-off. Manufacturer
            warranties on appliances, stone sealers, and fixtures pass directly through to the homeowner.
          </p>
        </section>

        <section id="ccpa" className="scroll-mt-24 rounded-[12px] bg-[#EDE6DA] border border-[#D9D4C7] p-6 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
            4. California Consumer Privacy Act (CCPA) &amp; US State Privacy Notice
          </h2>
          <p className="text-sm sm:text-base text-[#2E2A26] leading-relaxed">
            Visitors residing in California and other US states with comprehensive consumer privacy
            statutes have the right to request disclosure of personal data collected, request deletion
            of personal records, and opt out of any marketing communications. To exercise your rights,
            contact us at{' '}
            <a href={BRAND_INFO.emailHref} className="text-[#C2603B] underline">
              {BRAND_INFO.email}
            </a>{' '}
            or call{' '}
            <a href={BRAND_INFO.phoneHref} className="text-[#C2603B] underline tabular-nums">
              {BRAND_INFO.phoneDisplay}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
