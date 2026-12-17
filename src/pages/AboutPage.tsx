import { Link } from 'react-router-dom';
import { Award, Leaf, ShieldCheck } from 'lucide-react';
import { BRAND_INFO, IMAGES, TEAM_MEMBERS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';

export function AboutPage() {
  usePageSeo(
    `About Our Design-Build Studio | ${BRAND_INFO.name}`,
    `Meet the designers, project managers, and master craftsmen behind ${BRAND_INFO.name} in ${BRAND_INFO.cityState}.`
  );

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Story Split */}
        <div>
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-[#C2603B]">Our Story · Est. {BRAND_INFO.foundedYear}</p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] leading-tight">
                Crafted by Designers Who Understand Structure—and Builders Who Care About Detail
              </h1>
              <p className="text-base text-[#2E2A26] leading-relaxed">
                {BRAND_INFO.name} began in {BRAND_INFO.cityState} with a straightforward belief:
                homeowners deserve architectural warmth without renovation chaos. By keeping spatial
                planning, interior finishes, structural engineering, and carpentry under one roof,
                we protect both design intent and your family&rsquo;s budget.
              </p>
              <p className="text-sm text-[#7A7268] leading-relaxed">
                {BRAND_INFO.credentialsLine} · Serving {BRAND_INFO.serviceRegionSummary}.
              </p>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                src={IMAGES.founderStudio}
                alt="Alder & Arch studio team reviewing architectural blueprints"
                containerClassName="arch-mask aspect-[4/3] border border-[#D9D4C7]"
              />
            </div>
          </div>
        </div>

        {/* Team */}
        <section>
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Leadership &amp; Craft</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F]">
              Designers, Project Managers &amp; Master Carpenters
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] overflow-hidden flex flex-col"
              >
                <SiteImage
                  src={member.image}
                  alt={member.name}
                  containerClassName="aspect-[4/3]"
                />
                <div className="p-5 flex-1">
                  <h3 className="font-display text-lg font-semibold text-[#3B4A2F]">{member.name}</h3>
                  <p className="text-xs font-medium text-[#C2603B] mb-2">{member.role}</p>
                  <p className="text-sm text-[#7A7268] leading-relaxed">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Licenses, Awards & Sustainability */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          <div className="rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/50 p-7 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#C2603B]" />
            <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
              Licenses &amp; Credentials
            </h2>
            <ul className="space-y-2 text-sm text-[#2E2A26]">
              <li>{BRAND_INFO.credentialsLine}</li>
              <li>$2M General Liability &amp; Workers&rsquo; Compensation Coverage</li>
              <li>NCIDQ &amp; ASID Certified Interior Design Studio</li>
              <li>NARI (National Association of the Remodeling Industry) Member</li>
            </ul>
          </div>

          <div className="rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/50 p-7 space-y-3">
            <Award className="w-6 h-6 text-[#C2603B]" />
            <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
              Awards &amp; Recognition
            </h2>
            <ul className="space-y-2 text-sm text-[#2E2A26]">
              <li>Best of Houzz Design &amp; Client Service (2021–2026)</li>
              <li>NARI Contractor of the Year — Kitchen Over $100K</li>
              <li>Angi Super Service Award Recipient</li>
              <li>Austin Home Tour Featured Remodeler</li>
            </ul>
          </div>

          <div className="rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/50 p-7 space-y-3">
            <Leaf className="w-6 h-6 text-[#3B4A2F]" />
            <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
              Values &amp; Sustainability
            </h2>
            <p className="text-sm text-[#2E2A26] leading-relaxed">
              We specify zero-VOC mineral limewash paints, FSC-certified domestic white oak,
              water-saving WaterSense plumbing fixtures, and donate salvageable cabinets and
              appliances to Austin Habitat for Humanity ReStore.
            </p>
          </div>
        </section>

        <div className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              Visit Our South Lamar Showroom
            </h2>
            <p className="text-sm text-[#F7F3EC]/85 mt-1">
              {BRAND_INFO.fullAddress} · {BRAND_INFO.hours}
            </p>
          </div>
          <Link
            to="/consultation"
            className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3.5 whitespace-nowrap shrink-0"
          >
            Schedule a Showroom Visit
          </Link>
        </div>
      </div>
    </div>
  );
}
