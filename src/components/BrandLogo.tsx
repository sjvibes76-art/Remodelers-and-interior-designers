import { BRAND_INFO } from '../data/siteData';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * ============================================================================
 * REUSABLE BRAND LOGO COMPONENT
 * To replace this SVG logo with your own image file:
 * 1. Place your logo file in /public/logo.svg (or /src/assets/logo.png).
 * 2. Replace the <svg> block below with:
 *    <img src="/logo.svg" alt={BRAND_INFO.name} className="h-9 w-auto" />
 * ============================================================================
 */
export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const primaryColor = variant === 'light' ? '#F7F3EC' : '#3B4A2F';
  const accentColor = '#C2603B';
  const textColor = variant === 'light' ? 'text-[#F7F3EC]' : 'text-[#3B4A2F]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural arch doorway */}
        <path
          d="M14 54V28C14 18.0589 22.0589 10 32 10C41.9411 10 50 18.0589 50 28V54"
          stroke={primaryColor}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Inner terracotta arch & designer compass/ruler line */}
        <path
          d="M22 54V30C22 24.4772 26.4772 20 32 20C37.5228 20 42 24.4772 42 30V54"
          stroke={accentColor}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Drafting baseline with architectural tick marks */}
        <line
          x1="9"
          y1="54"
          x2="55"
          y2="54"
          stroke={primaryColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="32"
          y1="20"
          x2="32"
          y2="54"
          stroke={primaryColor}
          strokeWidth="1.75"
          strokeDasharray="3 4"
        />
      </svg>
      <span className={`font-display text-xl font-semibold tracking-tight ${textColor}`}>
        {BRAND_INFO.name}
      </span>
    </span>
  );
}
