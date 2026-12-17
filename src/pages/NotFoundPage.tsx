import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../data/siteData';
import { usePageSeo } from '../components/SeoHead';

export function NotFoundPage() {
  usePageSeo(
    `Page Not Found | ${BRAND_INFO.name}`,
    `We could not find that page. Explore our remodeling projects, services, or contact our team.`
  );

  return (
    <div className="py-24 px-4 text-center max-w-xl mx-auto space-y-5">
      <p className="text-sm font-medium text-[#C2603B] tabular-nums">404 · Page Not Found</p>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F]">
        This Room Isn&rsquo;t on Our Blueprint
      </h1>
      <p className="text-base text-[#7A7268]">
        The page you requested may have moved or been renamed. Explore one of our main studio rooms below.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          to="/"
          className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3"
        >
          Back to Home
        </Link>
        <Link
          to="/projects"
          className="rounded-[12px] bg-[#3B4A2F] hover:bg-[#2B3822] text-[#F7F3EC] text-sm font-medium px-6 py-3"
        >
          View Projects
        </Link>
        <Link
          to="/contact"
          className="rounded-[12px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-[#3B4A2F] text-sm font-medium px-6 py-3"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
