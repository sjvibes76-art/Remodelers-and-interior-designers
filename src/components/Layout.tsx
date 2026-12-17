import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowUp,
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import { BRAND_INFO, SOCIAL_LINKS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import { NewsletterModal } from './NewsletterModal';
import { validateEmail } from '../utils/remodelLogic';

const PRIMARY_NAV = [
  { to: '/services', label: 'Services' },
  { to: '/interior-design', label: 'Interior Design' },
  { to: '/projects', label: 'Projects' },
  { to: '/process-pricing', label: 'Process & Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerNewsletterStatus, setFooterNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFooterNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(footerEmail)) {
      setFooterNewsletterStatus('error');
      return;
    }
    setFooterNewsletterStatus('success');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#2E2A26]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F7F3EC]/95 backdrop-blur-md border-b border-[#D9D4C7] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 lg:gap-8">
          <Link to="/" aria-label={`${BRAND_INFO.name} Home`} className="shrink-0">
            <BrandLogo variant="dark" />
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#3B4A2F] border-[#C2603B]'
                      : 'text-[#2E2A26] border-transparent hover:text-[#3B4A2F] hover:border-[#D9D4C7]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={BRAND_INFO.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-medium text-[#3B4A2F] hover:text-[#2B3822] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C2603B]" strokeWidth={1.75} />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>

            <Link
              to="/consultation"
              className="hidden sm:inline-flex items-center justify-center rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-4 py-2.5 whitespace-nowrap shrink-0 transition-colors"
            >
              Book a Consultation
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-[#D9D4C7] text-[#3B4A2F] hover:bg-[#EDE6DA]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#D9D4C7] bg-[#F7F3EC] px-4 py-5 space-y-4">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              {[
                ...PRIMARY_NAV,
                { to: '/tools', label: 'Cost Estimator' },
                { to: '/reviews', label: 'Reviews' },
                { to: '/service-areas', label: 'Service Areas' },
                { to: '/blog', label: 'Design Journal' },
                { to: '/faq', label: 'FAQ' },
                { to: '/careers', label: 'Careers' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-[12px] text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#3B4A2F] text-[#F7F3EC]'
                        : 'text-[#2E2A26] hover:bg-[#EDE6DA]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#D9D4C7] flex flex-col gap-2.5">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#3B4A2F]"
              >
                <Phone className="w-4 h-4 text-[#C2603B]" />
                <span>Call {BRAND_INFO.phoneDisplay}</span>
              </a>
              <Link
                to="/consultation"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-4 py-3"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Deep Olive Editorial Footer */}
      <footer className="bg-[#3B4A2F] text-[#F7F3EC] border-t border-[#2B3822] pb-16 sm:pb-0 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F7F3EC]/15">
            {/* Brand & Showroom Column */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block">
                <BrandLogo variant="light" />
              </Link>
              <p className="text-sm text-[#F7F3EC]/85 leading-relaxed max-w-sm">
                {BRAND_INFO.tagline} Full-service remodeling, kitchen and bath renovation, and
                interior design serving {BRAND_INFO.serviceRegionSummary}.
              </p>
              <div className="space-y-2 text-sm text-[#F7F3EC]/90 pt-1">
                <a
                  href={BRAND_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-[#E9D3C6] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C2603B] shrink-0 mt-0.5" />
                  <span>{BRAND_INFO.fullAddress}</span>
                </a>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex items-center gap-2 hover:text-[#E9D3C6] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C2603B] shrink-0" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND_INFO.emailHref}
                  className="flex items-center gap-2 hover:text-[#E9D3C6] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C2603B] shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </a>
                <p className="text-xs text-[#F7F3EC]/75 pt-1">{BRAND_INFO.hours}</p>
                <p className="text-xs text-[#E9D3C6] font-medium">{BRAND_INFO.credentialsLine}</p>
              </div>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display text-base font-medium text-[#F7F3EC]">Services</h3>
              <ul className="space-y-2 text-sm text-[#F7F3EC]/80">
                <li>
                  <Link to="/services/kitchen-remodeling" className="hover:text-white transition-colors">
                    Kitchen Remodeling
                  </Link>
                </li>
                <li>
                  <Link to="/services/bathroom-remodeling" className="hover:text-white transition-colors">
                    Bathroom Remodeling
                  </Link>
                </li>
                <li>
                  <Link to="/services/whole-home-renovation" className="hover:text-white transition-colors">
                    Whole-Home Renovation
                  </Link>
                </li>
                <li>
                  <Link to="/services/home-additions" className="hover:text-white transition-colors">
                    Additions &amp; ADUs
                  </Link>
                </li>
                <li>
                  <Link to="/interior-design" className="hover:text-white transition-colors">
                    Interior Design
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-white transition-colors">
                    All Services
                  </Link>
                </li>
              </ul>
            </div>

            {/* Studio & Tools Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display text-base font-medium text-[#F7F3EC]">Explore</h3>
              <ul className="space-y-2 text-sm text-[#F7F3EC]/80">
                <li>
                  <Link to="/projects" className="hover:text-white transition-colors">
                    Project Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/process-pricing" className="hover:text-white transition-colors">
                    Process &amp; Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/tools" className="hover:text-white transition-colors">
                    Cost Estimator &amp; Checklist
                  </Link>
                </li>
                <li>
                  <Link to="/service-areas" className="hover:text-white transition-colors">
                    Service Areas
                  </Link>
                </li>
                <li>
                  <Link to="/reviews" className="hover:text-white transition-colors">
                    Client Reviews
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white transition-colors">
                    Design Journal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company & Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#F7F3EC]/80">
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
                <Link to="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
                <Link to="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
                <Link to="/consultation" className="hover:text-[#E9D3C6] font-medium transition-colors">
                  Free Consultation
                </Link>
              </div>

              <div className="pt-2">
                <h3 className="font-display text-base font-medium text-[#F7F3EC] mb-1.5">
                  Remodeling Planning Guide
                </h3>
                <p className="text-xs text-[#F7F3EC]/75 mb-3">
                  Seasonal inspiration, real project budgets, and renovation timelines.
                </p>
                {footerNewsletterStatus === 'success' ? (
                  <p className="text-xs text-[#E9D3C6] bg-[#2B3822] rounded-[12px] px-3.5 py-2.5">
                    Preference saved for {footerEmail}.{' '}
                    <Link to="/tools" className="underline text-white">
                      Open the Planning Checklist
                    </Link>
                    .
                  </p>
                ) : (
                  <form onSubmit={handleFooterNewsletter} noValidate className="flex gap-2">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address for planning guide
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={footerEmail}
                      onChange={(e) => {
                        setFooterEmail(e.target.value);
                        if (footerNewsletterStatus === 'error') setFooterNewsletterStatus('idle');
                      }}
                      placeholder="Your email address"
                      className="flex-1 min-w-0 rounded-[12px] bg-[#2B3822] border border-[#F7F3EC]/20 px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-[#F7F3EC]/50 focus:border-[#E9D3C6] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-4 py-2.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      Join
                    </button>
                  </form>
                )}
                {footerNewsletterStatus === 'error' && (
                  <p className="text-xs text-[#E9D3C6] mt-1.5">Please enter a valid email address.</p>
                )}
              </div>

              {/* Social Links */}
              <div className="pt-2">
                <p className="text-xs text-[#F7F3EC]/70 mb-2">Connect With Our Studio</p>
                <div className="flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#F7F3EC]/85 hover:text-white border border-[#F7F3EC]/20 hover:border-[#F7F3EC]/50 rounded-lg px-2.5 py-1.5 transition-colors"
                    >
                      <span>{social.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F3EC]/70">
            <p>
              &copy; {new Date().getFullYear()} {BRAND_INFO.legalName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/legal#privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/legal#terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/legal#warranty" className="hover:text-white transition-colors">
                Warranty Policy
              </Link>
              <Link to="/legal#ccpa" className="hover:text-white transition-colors">
                California Privacy Notice (CCPA)
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Actions (appear once scrolled past hero) */}
      {showBackToTop && (
        <div className="hidden sm:flex fixed bottom-6 right-6 z-30 items-center gap-2.5 no-print">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#3B4A2F] hover:bg-[#2B3822] text-[#F7F3EC] shadow-lg flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          {pathname !== '/consultation' && (
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 rounded-full bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-4 py-3 shadow-lg transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Consultation</span>
            </Link>
          )}
        </div>
      )}

      {/* Mobile Compact Sticky Bar (< 15% of viewport height) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#3B4A2F] border-t border-[#2B3822] px-3 py-2 flex items-center gap-2 no-print">
        <a
          href={BRAND_INFO.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#2B3822] text-[#F7F3EC] text-xs font-medium py-2.5"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call</span>
        </a>
        <a
          href={BRAND_INFO.smsHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#2B3822] text-[#F7F3EC] text-xs font-medium py-2.5"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Text</span>
        </a>
        <Link
          to="/consultation"
          className="flex-[1.6] inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#C2603B] text-white text-xs font-medium py-2.5"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Consult</span>
        </Link>
      </div>

      <NewsletterModal />
    </div>
  );
}
