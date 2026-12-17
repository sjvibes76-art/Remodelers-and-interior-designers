import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail, validatePhone } from '../utils/remodelLogic';
import { usePageSeo } from '../components/SeoHead';

export function ContactPage() {
  usePageSeo(
    `Contact Our Showroom | ${BRAND_INFO.name}`,
    `Visit our South Lamar design showroom in ${BRAND_INFO.cityState}, call ${BRAND_INFO.phoneDisplay}, or send a project inquiry.`
  );

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Kitchen Remodeling',
    budgetRange: '$50,000 – $100,000',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!validateEmail(form.email)) errs.email = 'Please enter a valid email address.';
    if (!validatePhone(form.phone)) errs.phone = 'Please enter a 10-digit US phone number.';
    if (!form.message.trim()) errs.message = 'Please share a brief note about your project.';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <p className="text-sm font-medium text-[#C2603B] mb-2">Get in Touch</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-3">
            Visit Our Showroom or Send a Note
          </h1>
          <p className="text-base sm:text-lg text-[#7A7268] max-w-2xl">
            Browse cabinetry door profiles, natural stone slabs, and unlacquered brass hardware in
            person—or reach us directly by phone or email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] p-6 sm:p-8">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#3B4A2F] mb-2">
                  Send Us a Message
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Taylor Reed"
                      className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                    />
                    {errors.name && <p className="text-xs text-[#C2603B] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                      className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                    />
                    {errors.phone && <p className="text-xs text-[#C2603B] mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="taylor@example.com"
                    className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                  />
                  {errors.email && <p className="text-xs text-[#C2603B] mt-1">{errors.email}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-type" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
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
                    <label htmlFor="contact-budget" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                      Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      value={form.budgetRange}
                      onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                      className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                    >
                      <option>$15,000 – $50,000</option>
                      <option>$50,000 – $100,000</option>
                      <option>$100,000 – $200,000</option>
                      <option>$200,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your neighborhood, timeline, and goals..."
                    className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                  />
                  {errors.message && <p className="text-xs text-[#C2603B] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3.5 px-5 transition-colors"
                >
                  Send Message
                </button>
              </form>
            ) : (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#3B4A2F] mx-auto" />
                <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
                  Message Received
                </h2>
                <p className="text-sm text-[#7A7268] max-w-md mx-auto">
                  Thank you, {form.name}. We recorded your {form.projectType} inquiry ({form.budgetRange})
                  and will follow up within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[#C2603B] underline"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>

          {/* Showroom Details & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-7 space-y-5">
              <h2 className="font-display text-2xl font-semibold">Austin Design Showroom</h2>

              <div className="space-y-4 text-sm">
                <a
                  href={BRAND_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-[#E9D3C6]"
                >
                  <MapPin className="w-4 h-4 text-[#E9D3C6] shrink-0 mt-1" />
                  <span>{BRAND_INFO.fullAddress}</span>
                </a>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex items-center gap-3 hover:text-[#E9D3C6] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E9D3C6] shrink-0" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND_INFO.emailHref}
                  className="flex items-center gap-3 hover:text-[#E9D3C6]"
                >
                  <Mail className="w-4 h-4 text-[#E9D3C6] shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#E9D3C6] shrink-0 mt-1" />
                  <span>{BRAND_INFO.hours}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex-1 text-center rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3 px-4 transition-colors"
                >
                  Click to Call Now
                </a>
                <a
                  href={BRAND_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-[12px] border border-[#F7F3EC]/30 hover:bg-[#F7F3EC]/10 text-sm font-medium py-3 px-4"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Architectural Showroom Map Card */}
            <a
              href={BRAND_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA] p-6 hover:border-[#3B4A2F] transition-colors"
            >
              <svg
                viewBox="0 0 400 180"
                className="w-full h-36 rounded-[8px] bg-[#F7F3EC] border border-[#D9D4C7] mb-3"
                aria-hidden="true"
              >
                <path d="M0 45 H400 M0 110 H400 M95 0 V180 M245 0 V180" stroke="#D9D4C7" strokeWidth="2" />
                <path d="M30 155 Q170 95 360 35" stroke="#3B4A2F" strokeWidth="4" fill="none" strokeDasharray="6 4" />
                <circle cx="245" cy="74" r="11" fill="#C2603B" />
                <circle cx="245" cy="74" r="4" fill="#F7F3EC" />
                <text x="262" y="78" fill="#3B4A2F" fontSize="12" fontWeight="600">
                  South Lamar Showroom
                </text>
              </svg>
              <div className="flex items-center justify-between text-xs font-medium text-[#3B4A2F]">
                <span>{BRAND_INFO.addressLine1}, {BRAND_INFO.addressCityStateZip}</span>
                <span className="text-[#C2603B]">Open Directions &rarr;</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
