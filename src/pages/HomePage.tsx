import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Instagram,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BRAND_INFO,
  COMPANY_COUNTERS,
  GALLERY_ITEMS,
  HERO_SLIDES,
  IMAGES,
  PACKAGES,
  PROCESS_STEPS,
  PROJECTS,
  REVIEWS,
  SERVICES,
  SOCIAL_LINKS,
  TRUST_POINTS,
} from '../data/siteData';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';
import { validatePhone, validateZip } from '../utils/remodelLogic';

function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="border-t border-[#D9D4C7] pt-4">
      <div className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F] tabular-nums">
        {display}
        <span className="text-[#C2603B]">{suffix}</span>
      </div>
      <p className="text-sm text-[#7A7268] mt-1">{label}</p>
    </div>
  );
}

export function HomePage() {
  usePageSeo(
    `${BRAND_INFO.name} Design-Build | Remodeling & Interior Design in ${BRAND_INFO.cityState}`,
    `${BRAND_INFO.tagline} Custom kitchens, bathrooms, whole-home renovations, and interior design in ${BRAND_INFO.cityState}.`
  );

  const [activeSlide, setActiveSlide] = useState(0);
  const [beforeAfterToggle, setBeforeAfterToggle] = useState<Record<string, boolean>>({});
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Hero floating inquiry form state
  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    zip: '',
    projectType: 'Kitchen Remodeling',
    budget: '$50,000 – $100,000',
  });
  const [leadErrors, setLeadErrors] = useState<Record<string, string>>({});
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const handleHeroSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!leadForm.name.trim()) errs.name = 'Please enter your name.';
    if (!validatePhone(leadForm.phone)) errs.phone = 'Enter a 10-digit US phone number.';
    if (!validateZip(leadForm.zip)) errs.zip = 'Enter a valid 5-digit ZIP code.';

    if (Object.keys(errs).length > 0) {
      setLeadErrors(errs);
      return;
    }
    setLeadErrors({});
    setLeadSubmitted(true);
  };

  const currentSlide = HERO_SLIDES[activeSlide];
  const activeReview = REVIEWS[testimonialIndex];

  return (
    <div>
      {/* 1. HERO SLIDESHOW + FLOATING INQUIRY CARD */}
      <section className="relative min-h-[680px] lg:min-h-[760px] flex items-center bg-[#2E2A26] overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B18]/85 via-[#1E1B18]/55 to-[#1E1B18]/35" />
          </div>
        ))}

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Left Typography */}
            <div className="lg:col-span-7 text-[#F7F3EC] space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E9D3C6]">
                {currentSlide.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight text-[#F7F3EC]">
                {currentSlide.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#F7F3EC]/90 max-w-xl leading-relaxed">
                {currentSlide.subtext}
              </p>

              {/* Trust Points */}
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-[#F7F3EC]/90 pt-1">
                {TRUST_POINTS.map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#E9D3C6]" strokeWidth={2.2} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3.5 transition-colors"
                >
                  <span>Explore Our Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 rounded-[12px] border border-[#F7F3EC]/40 hover:bg-[#F7F3EC]/10 text-[#F7F3EC] text-sm font-medium px-5 py-3.5 transition-colors"
                >
                  <span>Estimate Your Remodel</span>
                </Link>
              </div>

              {/* Slideshow Controls */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Previous project slide"
                  className="w-9 h-9 rounded-full border border-[#F7F3EC]/30 flex items-center justify-center text-[#F7F3EC] hover:bg-[#F7F3EC]/15 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Show hero slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide ? 'w-8 bg-[#C2603B]' : 'w-2 bg-[#F7F3EC]/45 hover:bg-[#F7F3EC]/75'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next project slide"
                  className="w-9 h-9 rounded-full border border-[#F7F3EC]/30 flex items-center justify-center text-[#F7F3EC] hover:bg-[#F7F3EC]/15 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Hero Right Floating Inquiry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[12px] bg-[#F7F3EC] text-[#2E2A26] p-6 sm:p-7 shadow-2xl border border-[#D9D4C7]">
                {!leadSubmitted ? (
                  <>
                    <div className="mb-4">
                      <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
                        Start Your Project
                      </h2>
                      <p className="text-xs sm:text-sm text-[#7A7268] mt-1">
                        Schedule a complimentary in-home or showroom consultation in {BRAND_INFO.cityState}.
                      </p>
                    </div>

                    <form onSubmit={handleHeroSubmit} noValidate className="space-y-3.5">
                      <div>
                        <label htmlFor="hero-name" className="block text-xs font-medium text-[#2E2A26] mb-1">
                          Full Name
                        </label>
                        <input
                          id="hero-name"
                          type="text"
                          value={leadForm.name}
                          onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                          placeholder="Jordan Taylor"
                          className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-3.5 py-2.5 text-sm focus:border-[#3B4A2F] focus:outline-none"
                        />
                        {leadErrors.name && (
                          <p className="text-xs text-[#C2603B] mt-1">{leadErrors.name}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="hero-phone" className="block text-xs font-medium text-[#2E2A26] mb-1">
                            Phone
                          </label>
                          <input
                            id="hero-phone"
                            type="tel"
                            value={leadForm.phone}
                            onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                            placeholder="(555) 123-4567"
                            className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-3.5 py-2.5 text-sm focus:border-[#3B4A2F] focus:outline-none"
                          />
                          {leadErrors.phone && (
                            <p className="text-xs text-[#C2603B] mt-1">{leadErrors.phone}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="hero-zip" className="block text-xs font-medium text-[#2E2A26] mb-1">
                            ZIP Code
                          </label>
                          <input
                            id="hero-zip"
                            type="text"
                            value={leadForm.zip}
                            onChange={(e) => setLeadForm({ ...leadForm, zip: e.target.value })}
                            placeholder="78704"
                            className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-3.5 py-2.5 text-sm focus:border-[#3B4A2F] focus:outline-none"
                          />
                          {leadErrors.zip && (
                            <p className="text-xs text-[#C2603B] mt-1">{leadErrors.zip}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="hero-type" className="block text-xs font-medium text-[#2E2A26] mb-1">
                            Project Type
                          </label>
                          <select
                            id="hero-type"
                            value={leadForm.projectType}
                            onChange={(e) => setLeadForm({ ...leadForm, projectType: e.target.value })}
                            className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-3 py-2.5 text-sm focus:border-[#3B4A2F] focus:outline-none"
                          >
                            <option>Kitchen Remodeling</option>
                            <option>Bathroom Remodeling</option>
                            <option>Whole-Home Renovation</option>
                            <option>Basement Finishing</option>
                            <option>Addition / ADU</option>
                            <option>Interior Design</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="hero-budget" className="block text-xs font-medium text-[#2E2A26] mb-1">
                            Estimated Budget
                          </label>
                          <select
                            id="hero-budget"
                            value={leadForm.budget}
                            onChange={(e) => setLeadForm({ ...leadForm, budget: e.target.value })}
                            className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-3 py-2.5 text-sm focus:border-[#3B4A2F] focus:outline-none"
                          >
                            <option>$15,000 – $50,000</option>
                            <option>$50,000 – $100,000</option>
                            <option>$100,000 – $200,000</option>
                            <option>$200,000+</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3.5 px-5 transition-colors mt-1"
                      >
                        Request a Free Consultation
                      </button>
                      <p className="text-[11px] text-[#7A7268] text-center">
                        Fixed-price proposals · {BRAND_INFO.credentialsLine}
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="py-6 text-center space-y-3">
                    <CheckCircle2 className="w-11 h-11 text-[#3B4A2F] mx-auto" />
                    <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
                      Consultation Request Received
                    </h2>
                    <p className="text-sm text-[#7A7268] leading-relaxed">
                      Thank you, <span className="font-medium text-[#2E2A26]">{leadForm.name}</span>.
                      We noted your <span className="font-medium text-[#2E2A26]">{leadForm.projectType}</span>{' '}
                      inquiry for ZIP <span className="tabular-nums font-medium">{leadForm.zip}</span> ({leadForm.budget}).
                    </p>
                    <div className="pt-2 flex flex-col gap-2">
                      <Link
                        to="/consultation"
                        className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-2.5 px-4 transition-colors"
                      >
                        Add Room Details &amp; Preferred Date
                      </Link>
                      <button
                        type="button"
                        onClick={() => setLeadSubmitted(false)}
                        className="text-xs text-[#7A7268] hover:text-[#2E2A26] underline"
                      >
                        Submit another request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AS FEATURED IN STRIP */}
      <section className="bg-[#EDE6DA] border-b border-[#D9D4C7] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <p className="text-xs font-medium tracking-wide text-[#7A7268]">
            Recognized For Craft &amp; Transparency
          </p>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-sm font-display text-[#3B4A2F]">
            <span>Best of Houzz Design &amp; Service</span>
            <span className="text-[#D9D4C7]" aria-hidden="true">|</span>
            <span>5.0 Google Verified Rating</span>
            <span className="text-[#D9D4C7]" aria-hidden="true">|</span>
            <span>Angi Super Service Award</span>
            <span className="text-[#D9D4C7]" aria-hidden="true">|</span>
            <span>NARI Remodeler Member</span>
          </div>
        </div>
      </section>

      {/* 3. INTRO / WELCOME WITH FOUNDER PORTRAIT */}
      <section className="py-16 lg:py-24 bg-[#F7F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto">
              <SiteImage
                src={IMAGES.founderStudio}
                alt={`${BRAND_INFO.founderName} reviewing blueprints and stone samples in the Austin studio`}
                containerClassName="arch-mask aspect-[3/4] shadow-lg border border-[#D9D4C7]"
              />
              <div className="mt-4 flex items-center justify-between text-xs text-[#7A7268]">
                <span className="font-medium text-[#3B4A2F]">{BRAND_INFO.founderName}</span>
                <span>{BRAND_INFO.founderRole}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-medium text-[#C2603B]">
              Welcome to {BRAND_INFO.name}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F] leading-tight">
              Architecture, interior design, and master craftsmanship—united under one accountable roof.
            </h2>
            <p className="text-base text-[#2E2A26] leading-relaxed">
              Traditional remodeling forces homeowners to juggle separate designers, structural engineers,
              and contractors while budgets drift. Since {BRAND_INFO.foundedYear}, our Austin studio has
              refined an integrated design-build approach: we design every millimeter in 3D, source
              enduring natural materials in our South Lamar showroom, and build with fixed-price certainty.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2">
              {COMPANY_COUNTERS.map((counter) => (
                <AnimatedCounter key={counter.label} {...counter} />
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#3B4A2F] hover:bg-[#2B3822] text-[#F7F3EC] text-sm font-medium px-5 py-3 transition-colors"
              >
                <span>Meet Our Studio &amp; Craftsmen</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/service-areas"
                className="inline-flex items-center gap-2 rounded-[12px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-[#3B4A2F] text-sm font-medium px-5 py-3 transition-colors"
              >
                <span>Areas We Serve</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW (ALL 8 SERVICES) */}
      <section className="py-16 lg:py-24 bg-[#EDE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#C2603B] mb-2">Full-Scope Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F]">
                Remodeling &amp; Interior Design Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B4A2F] hover:text-[#C2603B] transition-colors"
            >
              <span>Compare All Services &amp; Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group rounded-[12px] bg-[#F7F3EC] border border-[#D9D4C7] overflow-hidden flex flex-col hover:border-[#3B4A2F]/40 transition-colors"
              >
                <SiteImage
                  src={service.heroImage}
                  alt={service.title}
                  zoomOnHover
                  containerClassName="aspect-[4/3]"
                />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-[#7A7268] mb-1.5 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}. {service.category} · {service.startingAt}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#3B4A2F] group-hover:text-[#C2603B] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#7A7268] leading-relaxed flex-1 mb-4">
                    {service.summary}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B4A2F]">
                    <span>Explore Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PROCESS IN 5 STEPS */}
      <section className="py-16 lg:py-24 bg-[#F7F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#C2603B] mb-2">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F]">
              Our Proven 5-Step Design-Build Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-[12px] bg-[#EDE6DA]/70 border border-[#D9D4C7] p-6 flex flex-col"
              >
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-display text-2xl font-semibold text-[#C2603B] tabular-nums">
                    {step.step}
                  </span>
                  <span className="text-xs text-[#7A7268]">{step.timeline}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#3B4A2F] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#7A7268] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9D4C7] pt-6">
            <p className="text-sm text-[#7A7268]">
              Curious what your timeline and budget look like? Try our interactive estimator.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/process-pricing"
                className="rounded-[12px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-[#3B4A2F] text-sm font-medium px-4 py-2.5 transition-colors"
              >
                See Investment Guide
              </Link>
              <Link
                to="/tools"
                className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-4 py-2.5 transition-colors"
              >
                Launch Cost Estimator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS WITH BEFORE/AFTER TOGGLE */}
      <section className="py-16 lg:py-24 bg-[#EDE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-medium text-[#C2603B] mb-2">Selected Renovations</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F]">
                Featured Transformations
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B4A2F] hover:text-[#C2603B]"
            >
              <span>View Full Portfolio &amp; Sliders</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PROJECTS.slice(0, 3).map((project) => {
              const showBefore = Boolean(beforeAfterToggle[project.id]);
              return (
                <article
                  key={project.id}
                  className="group rounded-[12px] bg-[#F7F3EC] border border-[#D9D4C7] overflow-hidden flex flex-col"
                >
                  <div className="relative">
                    <SiteImage
                      src={showBefore ? project.beforeImage : project.afterImage}
                      alt={`${project.title} (${showBefore ? 'Before' : 'After'})`}
                      zoomOnHover
                      containerClassName="aspect-[16/10]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setBeforeAfterToggle((prev) => ({
                          ...prev,
                          [project.id]: !prev[project.id],
                        }))
                      }
                      className="absolute bottom-3 right-3 rounded-[10px] bg-[#2E2A26]/85 hover:bg-[#3B4A2F] text-[#F7F3EC] text-xs font-medium px-3 py-1.5 transition-colors"
                    >
                      {showBefore ? 'Showing Before · View After' : 'Show Before Photo'}
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-[#7A7268] mb-2 tabular-nums">
                      {project.neighborhood} · {project.timeline} · {project.budgetRange}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#3B4A2F] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#7A7268] leading-relaxed flex-1 mb-5">
                      {project.summary}
                    </p>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2603B] hover:text-[#A84E2D]"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US + PACKAGES PREVIEW */}
      <section className="py-16 lg:py-24 bg-[#F7F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-[#C2603B]">Why Homeowners Choose Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F]">
                Built for Peace of Mind From Demo Day to Reveal
              </h2>
              <p className="text-base text-[#7A7268] leading-relaxed">
                Remodeling is an investment in your daily life. We guard your home, schedule, and
                budget as carefully as our own.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  title: 'Design-Build Under One Roof',
                  body: 'Architects, interior designers, and licensed builders collaborate daily—no finger-pointing.',
                },
                {
                  title: 'Transparent Fixed-Price Contracts',
                  body: 'Every stone slab, fixture, and trade line item is locked before demolition starts.',
                },
                {
                  title: 'Dedicated Project Manager',
                  body: 'One point of contact with weekly photo updates, schedule tracking, and site supervision.',
                },
                {
                  title: 'Clean Job Sites & On-Time Delivery',
                  body: 'HEPA air scrubbers, zip-wall dust barriers, daily floor sweeps, and 97% on-time handovers.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/50 p-5"
                >
                  <ShieldCheck className="w-5 h-5 text-[#C2603B] mb-2.5" strokeWidth={1.75} />
                  <h3 className="font-display text-lg font-semibold text-[#3B4A2F] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#7A7268] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Packages Preview */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-sm font-medium text-[#C2603B] mb-2">Flexible Ways to Work Together</p>
              <h2 className="font-display text-3xl font-semibold text-[#3B4A2F]">
                Service Packages Preview
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                    {pkg.ctaLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINANCING BANNER + TESTIMONIALS SLIDER */}
      <section className="py-16 lg:py-24 bg-[#EDE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Financing Strip */}
          <div className="rounded-[12px] bg-[#E9D3C6]/65 border border-[#D9D4C7] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C2603B]">
                <Award className="w-4 h-4" />
                <span>Flexible Renovation Financing</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F]">
                Flexible financing available, 0% options for qualified buyers.
              </h2>
              <p className="text-sm sm:text-base text-[#2E2A26]/85">
                Explore fixed monthly payment plans from $35,000 to $250,000 with soft-pull pre-qualification
                and zero prepayment penalties.
              </p>
            </div>
            <Link
              to="/consultation?topic=financing"
              className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3.5 whitespace-nowrap shrink-0 transition-colors self-start lg:self-center"
            >
              Ask About Financing Options
            </Link>
          </div>

          {/* Testimonials Slider */}
          <div className="rounded-[12px] bg-[#F7F3EC] border border-[#D9D4C7] p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <SiteImage
                  src={activeReview.projectImage}
                  alt={activeReview.location}
                  containerClassName="aspect-[4/3] rounded-[12px]"
                />
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C2603B]" aria-label="5 out of 5 stars">
                    {Array.from({ length: activeReview.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#7A7268]">
                    {activeReview.source} · {activeReview.date}
                  </span>
                </div>

                <blockquote className="font-display text-xl sm:text-2xl text-[#3B4A2F] leading-relaxed">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#D9D4C7]">
                  <div>
                    <p className="text-sm font-semibold text-[#2E2A26]">{activeReview.author}</p>
                    <p className="text-xs text-[#7A7268]">{activeReview.location}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)
                      }
                      aria-label="Previous client testimonial"
                      className="w-9 h-9 rounded-full border border-[#D9D4C7] hover:bg-[#EDE6DA] flex items-center justify-center text-[#3B4A2F]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setTestimonialIndex((prev) => (prev + 1) % REVIEWS.length)}
                      aria-label="Next client testimonial"
                      className="w-9 h-9 rounded-full border border-[#D9D4C7] hover:bg-[#EDE6DA] flex items-center justify-center text-[#3B4A2F]"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      to="/reviews"
                      className="ml-2 text-xs font-medium text-[#C2603B] hover:underline"
                    >
                      All {REVIEWS.length}+ Reviews
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM STUDIO FEED + LATEST BLOG POSTS */}
      <section className="py-16 lg:py-24 bg-[#F7F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Instagram Grid */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-medium text-[#C2603B] mb-1">Inside the Studio &amp; Job Sites</p>
                <h2 className="font-display text-3xl font-semibold text-[#3B4A2F]">
                  Latest From {SOCIAL_LINKS[0].handle}
                </h2>
              </div>
              <a
                href={SOCIAL_LINKS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#3B4A2F] hover:text-[#C2603B]"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow on Instagram</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {GALLERY_ITEMS.slice(0, 6).map((item) => (
                <Link
                  key={item.id}
                  to={`/projects/${item.caseStudySlug}`}
                  className="group relative rounded-[12px] overflow-hidden aspect-square border border-[#D9D4C7]"
                >
                  <SiteImage src={item.image} alt={item.title} zoomOnHover containerClassName="w-full h-full" />
                  <div className="absolute inset-0 bg-[#2E2A26]/0 group-hover:bg-[#2E2A26]/45 transition-colors flex items-end p-3">
                    <span className="text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity line-clamp-2">
                      {item.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Latest Blog Posts */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-medium text-[#C2603B] mb-1">Planning &amp; Design Journal</p>
                <h2 className="font-display text-3xl font-semibold text-[#3B4A2F]">
                  Recent Guides &amp; Stories
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B4A2F] hover:text-[#C2603B]"
              >
                <span>Read All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/40 overflow-hidden flex flex-col"
                >
                  <SiteImage
                    src={post.image}
                    alt={post.title}
                    zoomOnHover
                    containerClassName="aspect-[16/10]"
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-[#7A7268] mb-2">
                      {post.category} · {post.date} · {post.readTime}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#3B4A2F] group-hover:text-[#C2603B] transition-colors mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#7A7268] leading-relaxed flex-1">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="bg-[#3B4A2F] text-[#F7F3EC] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <Sparkles className="w-6 h-6 text-[#E9D3C6] mx-auto" strokeWidth={1.5} />
          <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight">
            Let&rsquo;s Design the Home You Love.
          </h2>
          <p className="text-base sm:text-lg text-[#F7F3EC]/85 max-w-2xl mx-auto">
            Meet our designers in our South Lamar showroom or schedule an in-home walkthrough anywhere
            across {BRAND_INFO.serviceRegionSummary}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/consultation"
              className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-7 py-3.5 transition-colors"
            >
              Book Your Free Consultation
            </Link>
            <a
              href={BRAND_INFO.phoneHref}
              className="rounded-[12px] border border-[#F7F3EC]/35 hover:bg-[#F7F3EC]/10 text-[#F7F3EC] text-sm font-medium px-6 py-3.5 transition-colors tabular-nums"
            >
              Call {BRAND_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
