import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Upload, X } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail, validatePhone, validateZip } from '../utils/remodelLogic';
import { usePageSeo } from '../components/SeoHead';

const ROOM_OPTIONS = [
  'Kitchen',
  'Primary Bathroom',
  'Guest / Hall Bath',
  'Living / Dining Area',
  'Basement / Lower Level',
  'Primary Suite Addition',
  'Exterior / Courtyard',
];

const STYLE_OPTIONS = [
  'Transitional',
  'Modern',
  'Traditional',
  'Farmhouse',
  'Scandinavian',
  'Coastal',
];

export function ConsultationPage() {
  usePageSeo(
    `Book a Free Remodeling Consultation | ${BRAND_INFO.name}`,
    `Schedule your complimentary in-home or showroom consultation with ${BRAND_INFO.name} in ${BRAND_INFO.cityState}.`
  );

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || 'Kitchen Remodeling';
  const initialStyle = searchParams.get('style') || 'Transitional';
  const initialPackage = searchParams.get('package') || 'Design + Build';

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    projectType: initialService,
    packagePreference: initialPackage,
    rooms: ['Kitchen'] as string[],
    homeType: 'Single-Family Home',
    budget: '$50,000 – $100,000',
    timeline: 'Within 2–4 Months',
    styles: [initialStyle] as string[],
    address: '',
    zip: '',
    preferredDate: '',
    preferredTime: 'Morning (9:00 AM – 12:00 PM)',
    fullName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [photoPreviews, setPhotoPreviews] = useState<{ name: string; url: string }[]>([]);

  const toggleArrayValue = (key: 'rooms' | 'styles', value: string) => {
    setForm((prev) => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  };

  const handlePhotoSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 4);
    const mapped = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setPhotoPreviews((prev) => [...prev, ...mapped].slice(0, 4));
  };

  const removePhoto = (index: number) => {
    setPhotoPreviews((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateStep = (targetStep: number): boolean => {
    const errs: Record<string, string> = {};
    if (targetStep === 1 && form.rooms.length === 0) {
      errs.rooms = 'Please select at least one room or area.';
    }
    if (targetStep === 3) {
      if (!form.address.trim()) errs.address = 'Please enter your street address.';
      if (!validateZip(form.zip)) errs.zip = 'Please enter a valid 5-digit US ZIP code.';
    }
    if (targetStep === 4) {
      if (!form.fullName.trim()) errs.fullName = 'Please enter your full name.';
      if (!validateEmail(form.email)) errs.email = 'Please enter a valid email address.';
      if (!validatePhone(form.phone)) errs.phone = 'Please enter a 10-digit US phone number.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    setSubmitted(true);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Book a Free Consultation' }]} />

        <div className="mb-10">
          <p className="text-sm font-medium text-[#C2603B] mb-2">Complimentary Discovery Session</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-3">
            Schedule Your Project Consultation
          </h1>
          <p className="text-base text-[#7A7268]">
            Share your project goals, inspiration photos, and preferred time. We will prepare ballpark
            investment ranges and relevant case studies for our meeting.
          </p>
        </div>

        {!submitted ? (
          <div className="rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] p-6 sm:p-10">
            {/* Step Progress Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs font-medium text-[#7A7268] mb-2 tabular-nums">
                <span>Step {step} of 4</span>
                <span>
                  {step === 1 && 'Project Scope & Home'}
                  {step === 2 && 'Budget, Timeline & Style'}
                  {step === 3 && 'Site Photos & Address'}
                  {step === 4 && 'Schedule & Contact Info'}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#D9D4C7] overflow-hidden">
                <div
                  className="h-full bg-[#C2603B] transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="consult-type" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Primary Project Type
                      </label>
                      <select
                        id="consult-type"
                        value={form.projectType}
                        onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      >
                        <option>Kitchen Remodeling</option>
                        <option>Bathroom Remodeling</option>
                        <option>Whole-Home Renovation</option>
                        <option>Basement Finishing</option>
                        <option>Additions &amp; ADUs</option>
                        <option>Interior Design</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="consult-pkg" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Preferred Engagement Package
                      </label>
                      <select
                        id="consult-pkg"
                        value={form.packagePreference}
                        onChange={(e) => setForm({ ...form, packagePreference: e.target.value })}
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      >
                        <option>Design + Build</option>
                        <option>Design Only</option>
                        <option>Full-Service Estate</option>
                        <option>E-Design Studio Box</option>
                        <option>Full Room Design</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-[#3B4A2F] mb-2">Rooms Included</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {ROOM_OPTIONS.map((room) => {
                        const checked = form.rooms.includes(room);
                        return (
                          <button
                            key={room}
                            type="button"
                            onClick={() => toggleArrayValue('rooms', room)}
                            className={`text-left px-3.5 py-2.5 rounded-[10px] border text-xs sm:text-sm transition-colors ${
                              checked
                                ? 'bg-[#3B4A2F] text-[#F7F3EC] border-[#3B4A2F]'
                                : 'bg-white text-[#2E2A26] border-[#D9D4C7] hover:bg-[#F7F3EC]'
                            }`}
                          >
                            {room}
                          </button>
                        );
                      })}
                    </div>
                    {errors.rooms && <p className="text-xs text-[#C2603B] mt-1.5">{errors.rooms}</p>}
                  </div>

                  <div>
                    <label htmlFor="consult-hometype" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                      Home Type
                    </label>
                    <select
                      id="consult-hometype"
                      value={form.homeType}
                      onChange={(e) => setForm({ ...form, homeType: e.target.value })}
                      className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                    >
                      <option>Single-Family Home</option>
                      <option>Historic Bungalow</option>
                      <option>Townhome</option>
                      <option>Condominium</option>
                      <option>Hill Country Estate</option>
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="consult-budget" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Estimated Investment Range (USD)
                      </label>
                      <select
                        id="consult-budget"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      >
                        <option>$15,000 – $35,000</option>
                        <option>$35,000 – $65,000</option>
                        <option>$50,000 – $100,000</option>
                        <option>$100,000 – $200,000</option>
                        <option>$200,000+</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="consult-timeline" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Target Start Timeline
                      </label>
                      <select
                        id="consult-timeline"
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      >
                        <option>As Soon As Possible</option>
                        <option>Within 2–4 Months</option>
                        <option>4–6 Months Out</option>
                        <option>Just Planning &amp; Budgeting</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-[#3B4A2F] mb-2">
                      Style Preferences (select all you enjoy)
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {STYLE_OPTIONS.map((style) => {
                        const checked = form.styles.includes(style);
                        return (
                          <button
                            key={style}
                            type="button"
                            onClick={() => toggleArrayValue('styles', style)}
                            className={`px-4 py-2.5 rounded-[10px] border text-sm transition-colors ${
                              checked
                                ? 'bg-[#3B4A2F] text-[#F7F3EC] border-[#3B4A2F]'
                                : 'bg-white text-[#2E2A26] border-[#D9D4C7] hover:bg-[#F7F3EC]'
                            }`}
                          >
                            {style}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <label htmlFor="consult-photos" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                      Optional: Upload Room or Inspiration Photos (up to 4)
                    </label>
                    <label
                      htmlFor="consult-photos"
                      className="flex flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-[#D9D4C7] bg-white/80 hover:bg-white p-6 cursor-pointer transition-colors"
                    >
                      <Upload className="w-6 h-6 text-[#C2603B] mb-2" />
                      <span className="text-sm font-medium text-[#3B4A2F]">
                        Click to preview photos from your device
                      </span>
                      <span className="text-xs text-[#7A7268] mt-1">JPG, PNG, or HEIC</span>
                      <input
                        id="consult-photos"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoSelect}
                        className="sr-only"
                      />
                    </label>

                    {photoPreviews.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                        {photoPreviews.map((photo, idx) => (
                          <div key={photo.url} className="relative rounded-[10px] overflow-hidden border border-[#D9D4C7] aspect-square bg-white">
                            <img
                              src={photo.url}
                              alt={photo.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removePhoto(idx)}
                              aria-label={`Remove ${photo.name}`}
                              className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#2E2A26]/80 text-white flex items-center justify-center"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="consult-address" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Project Street Address
                      </label>
                      <input
                        id="consult-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="1420 Barton Springs Rd"
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      />
                      {errors.address && <p className="text-xs text-[#C2603B] mt-1">{errors.address}</p>}
                    </div>

                    <div>
                      <label htmlFor="consult-zip" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        ZIP Code
                      </label>
                      <input
                        id="consult-zip"
                        type="text"
                        value={form.zip}
                        onChange={(e) => setForm({ ...form, zip: e.target.value })}
                        placeholder="78704"
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      />
                      {errors.zip && <p className="text-xs text-[#C2603B] mt-1">{errors.zip}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="consult-date" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        id="consult-date"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-time" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Preferred Time Window
                      </label>
                      <select
                        id="consult-time"
                        value={form.preferredTime}
                        onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      >
                        <option>Morning (9:00 AM – 12:00 PM)</option>
                        <option>Midday (12:00 PM – 3:00 PM)</option>
                        <option>Afternoon (3:00 PM – 6:00 PM)</option>
                        <option>Saturday Showroom Appointment</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="consult-name" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      />
                      {errors.fullName && <p className="text-xs text-[#C2603B] mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label htmlFor="consult-email" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Email
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@example.com"
                        className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                      />
                      {errors.email && <p className="text-xs text-[#C2603B] mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="consult-phone" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="consult-phone"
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
                    <label htmlFor="consult-notes" className="block text-sm font-medium text-[#3B4A2F] mb-1.5">
                      Project Notes or Goals
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Tell us what isn't working in your current layout or materials you love..."
                      className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Step Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-[#D9D4C7]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="rounded-[12px] border border-[#D9D4C7] bg-white hover:bg-[#F7F3EC] text-[#3B4A2F] text-sm font-medium px-5 py-3 transition-colors"
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="rounded-[12px] bg-[#3B4A2F] hover:bg-[#2B3822] text-[#F7F3EC] text-sm font-medium px-6 py-3 transition-colors"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-7 py-3.5 transition-colors inline-flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Confirm Consultation Request</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          <div className="rounded-[12px] bg-[#F7F3EC] border border-[#3B4A2F]/30 p-8 sm:p-10 space-y-6 shadow-md">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-10 h-10 text-[#3B4A2F] shrink-0" />
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#3B4A2F]">
                  Consultation Request Confirmed
                </h2>
                <p className="text-sm text-[#7A7268] mt-1">
                  Thank you, {form.fullName}. Here is the summary of your consultation request for your records.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[12px] bg-[#EDE6DA]/70 border border-[#D9D4C7] p-6 text-sm">
              <div>
                <p className="text-xs text-[#7A7268]">Project &amp; Package</p>
                <p className="font-medium text-[#3B4A2F]">
                  {form.projectType} ({form.packagePreference})
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7A7268]">Rooms &amp; Home Type</p>
                <p className="font-medium text-[#3B4A2F]">
                  {form.rooms.join(', ')} · {form.homeType}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7A7268]">Budget &amp; Timeline</p>
                <p className="font-medium text-[#3B4A2F] tabular-nums">
                  {form.budget} · {form.timeline}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7A7268]">Style Direction</p>
                <p className="font-medium text-[#3B4A2F]">{form.styles.join(', ') || 'Open'}</p>
              </div>
              <div>
                <p className="text-xs text-[#7A7268]">Property Address</p>
                <p className="font-medium text-[#3B4A2F]">
                  {form.address}, {form.zip}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7A7268]">Preferred Appointment</p>
                <p className="font-medium text-[#3B4A2F]">
                  {form.preferredDate || 'Flexible'} · {form.preferredTime}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3"
              >
                Explore Completed Projects
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                }}
                className="rounded-[12px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-[#3B4A2F] text-sm font-medium px-5 py-3"
              >
                Edit Details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
