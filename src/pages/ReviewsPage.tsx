import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { BRAND_INFO, REVIEWS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';

export function ReviewsPage() {
  usePageSeo(
    `Client Reviews & Testimonials | ${BRAND_INFO.name}`,
    `Read verified 5-star reviews from Austin homeowners on Google, Houzz Pro, Angi, and Yelp.`
  );

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Client Reviews' }]} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#C2603B] mb-2">Verified Homeowner Feedback</p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-3">
                5.0-Rated Craft &amp; Communication
              </h1>
              <p className="text-base text-[#7A7268]">
                More than 65% of our renovations come from repeat homeowners and neighborhood referrals.
              </p>
            </div>

            {/* Platform Rating Badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { platform: 'Google Reviews', score: '5.0 / 5.0' },
                { platform: 'Houzz Pro', score: 'Best of Houzz' },
                { platform: 'Yelp Verified', score: '4.9 / 5.0' },
              ].map((badge) => (
                <div
                  key={badge.platform}
                  className="rounded-[12px] bg-[#EDE6DA] border border-[#D9D4C7] px-4 py-3 text-left"
                >
                  <p className="text-xs text-[#7A7268]">{badge.platform}</p>
                  <p className="font-display text-base font-semibold text-[#3B4A2F] tabular-nums">
                    {badge.score}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Wall */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="rounded-[12px] bg-[#EDE6DA]/55 border border-[#D9D4C7] overflow-hidden flex flex-col"
            >
              <SiteImage
                src={review.projectImage}
                alt={review.location}
                containerClassName="aspect-[16/10]"
              />
              <div className="p-6 flex-1 flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#C2603B]" aria-label="5 stars">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#7A7268]">
                    {review.source} · {review.date}
                  </span>
                </div>

                <blockquote className="text-sm text-[#2E2A26] leading-relaxed flex-1">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <div className="pt-3 border-t border-[#D9D4C7]">
                  <p className="font-display text-base font-semibold text-[#3B4A2F]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#7A7268]">{review.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            to="/consultation"
            className="inline-block rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-7 py-3.5 transition-colors"
          >
            Start Your Own 5-Star Remodel
          </Link>
        </div>
      </div>
    </div>
  );
}
