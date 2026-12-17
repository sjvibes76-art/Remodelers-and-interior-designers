import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, X } from 'lucide-react';
import { validateEmail } from '../utils/remodelLogic';
import { BRAND_INFO } from '../data/siteData';

export function NewsletterModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const openOnce = () => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      setIsOpen(true);
    };

    const timer = window.setTimeout(openOnce, 20000);

    const handleScroll = () => {
      if (hasTriggeredRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = window.scrollY / docHeight;
        if (progress >= 0.4) {
          openOnce();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletter-modal-title"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-lg rounded-[12px] bg-[#F7F3EC] border border-[#D9D4C7] p-6 sm:p-8 shadow-2xl text-[#2E2A26]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close planning guide modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-[#7A7268] hover:text-[#2E2A26] hover:bg-[#EDE6DA] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C2603B] mb-2">
              <BookOpen className="w-4 h-4" strokeWidth={1.75} />
              <span>Free Studio Resource</span>
            </div>
            <h2
              id="newsletter-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#3B4A2F] leading-tight mb-3 pr-8"
            >
              Kitchen &amp; Bath Remodeling Planning Guide
            </h2>
            <p className="text-sm sm:text-base text-[#7A7268] leading-relaxed mb-6">
              Get our practical 2026 budgeting ranges, permit timeline milestones, and material
              selection checklist crafted by {BRAND_INFO.name} for US homeowners.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div>
                <label htmlFor="modal-guide-email" className="block text-xs font-medium text-[#2E2A26] mb-1.5">
                  Email Address
                </label>
                <input
                  id="modal-guide-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-[12px] border border-[#D9D4C7] bg-white px-4 py-3 text-sm text-[#2E2A26] placeholder:text-[#7A7268]/70 focus:border-[#3B4A2F] focus:outline-none"
                />
                {error && <p className="mt-1.5 text-xs text-[#C2603B] font-medium">{error}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white font-medium text-sm py-3 px-5 transition-colors"
              >
                Unlock the Planning Guide
              </button>
              <p className="text-xs text-[#7A7268] text-center">
                No spam, ever. Includes instant checklist access.
              </p>
            </form>
          </div>
        ) : (
          <div className="py-3 text-center">
            <CheckCircle2 className="w-11 h-11 text-[#3B4A2F] mx-auto mb-3" strokeWidth={1.75} />
            <h2
              id="newsletter-modal-title"
              className="font-display text-2xl font-semibold text-[#3B4A2F] mb-2"
            >
              Your Planning Guide Is Unlocked
            </h2>
            <p className="text-sm text-[#7A7268] leading-relaxed mb-6">
              Thank you for subscribing with <span className="font-medium text-[#2E2A26]">{email}</span>.
              Because this preview runs offline without a mail server, you can open and print our
              interactive Remodeling Planning Checklist right now below.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/tools"
                onClick={() => setIsOpen(false)}
                className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium py-3 px-5 transition-colors"
              >
                Open Planning Checklist &amp; Estimator
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-[12px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-[#2E2A26] text-sm font-medium py-3 px-5 transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
