import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BRAND_INFO, OPEN_POSITIONS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail, validatePhone } from '../utils/remodelLogic';
import { usePageSeo } from '../components/SeoHead';

export function CareersPage() {
  usePageSeo(
    `Careers in Design & Craftsmanship | ${BRAND_INFO.name}`,
    `Join ${BRAND_INFO.name} in Austin, TX. Open roles for interior designers, project managers, lead finish carpenters, and estimators.`
  );

  const [selectedRole, setSelectedRole] = useState(OPEN_POSITIONS[0].title);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    experience: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Please enter your full name.';
    if (!validateEmail(form.email)) errs.email = 'Please enter a valid email address.';
    if (!validatePhone(form.phone)) errs.phone = 'Please enter a 10-digit US phone number.';
    if (!form.experience.trim()) errs.experience = 'Share a quick note about your background.';
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Breadcrumbs items={[{ label: 'Careers' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Join Our Studio &amp; Field Team</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-4">
              Build Lasting Work With Respectful Craftspeople
            </h1>
            <p className="text-base sm:text-lg text-[#7A7268] leading-relaxed">
              We offer competitive salaries, health benefits, 401(k) matching, paid continuing
              education (NCIDQ / NARI), and organized job sites that value craft over shortcuts.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Open Positions */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#3B4A2F] mb-2">
              Current Openings
            </h2>
            {OPEN_POSITIONS.map((job) => (
              <div
                key={job.id}
                className={`rounded-[12px] border p-6 transition-colors ${
                  selectedRole === job.title
                    ? 'bg-[#EDE6DA] border-[#3B4A2F]'
                    : 'bg-[#EDE6DA]/45 border-[#D9D4C7]'
                }`}
              >
                <p className="text-xs font-medium text-[#C2603B]">
                  {job.department} · {job.type}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#3B4A2F] mt-1 mb-2">
                  {job.title}
                </h3>
                <p className="text-sm text-[#7A7268] leading-relaxed mb-4">{job.summary}</p>
                <button
                  type="button"
                  onClick={() => setSelectedRole(job.title)}
                  className="text-xs font-medium text-[#3B4A2F] hover:text-[#C2603B] underline"
                >
                  Apply for {job.title} &rarr;
                </button>
              </div>
            ))}
          </div>

          {/* Application Form */}
          <div className="lg:col-span-6 rounded-[12px] bg-[#EDE6DA]/70 border border-[#D9D4C7] p-6 sm:p-8">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
                  Submit Your Application
                </h2>
                <div>
                  <label htmlFor="career-role" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                    Position
                  </label>
                  <select
                    id="career-role"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                  >
                    {OPEN_POSITIONS.map((j) => (
                      <option key={j.id} value={j.title}>
                        {j.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="career-name" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                    Full Name
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Casey Alvarez"
                    className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                  />
                  {errors.name && <p className="text-xs text-[#C2603B] mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="career-email" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                      Email
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="casey@example.com"
                      className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                    />
                    {errors.email && <p className="text-xs text-[#C2603B] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="career-phone" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                      Phone
                    </label>
                    <input
                      id="career-phone"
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
                  <label htmlFor="career-portfolio" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                    Portfolio or LinkedIn URL (Optional)
                  </label>
                  <input
                    id="career-portfolio"
                    type="url"
                    value={form.portfolioUrl}
                    onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="career-exp" className="block text-xs font-medium text-[#3B4A2F] mb-1">
                    Relevant Experience
                  </label>
                  <textarea
                    id="career-exp"
                    rows={4}
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    placeholder="Tell us about residential remodeling or design projects you've led..."
                    className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                  />
                  {errors.experience && (
                    <p className="text-xs text-[#C2603B] mt-1">{errors.experience}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3.5 px-5 transition-colors"
                >
                  Submit Application
                </button>
              </form>
            ) : (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#3B4A2F] mx-auto" />
                <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">
                  Application Received
                </h2>
                <p className="text-sm text-[#7A7268]">
                  Thank you, {form.name}. Our hiring manager has recorded your application for{' '}
                  <strong className="text-[#2E2A26]">{selectedRole}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[#C2603B] underline pt-2"
                >
                  Apply for another role
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
