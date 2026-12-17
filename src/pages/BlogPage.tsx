import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS, BRAND_INFO } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';

const BLOG_CATEGORIES = [
  'All',
  'Budgeting Guides',
  'Design Trends',
  'Before & After Stories',
  'Kitchen & Bath Ideas',
];

export function BlogPage() {
  usePageSeo(
    `Design Inspiration & Remodeling Guides | ${BRAND_INFO.name}`,
    `Read practical kitchen and bath budgeting guides, design trends, and before-and-after transformation stories.`
  );

  const [category, setCategory] = useState('All');

  const filtered =
    category === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === category);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Design Journal' }]} />
          <div className="max-w-3xl mb-8">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Design Journal &amp; Guides</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-3">
              Inspiration, Budgets &amp; Real Remodeling Stories
            </h1>
            <p className="text-base sm:text-lg text-[#7A7268]">
              Honest guidance from our Austin designers and project managers to help you plan smarter.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#D9D4C7]">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-[#3B4A2F] text-[#F7F3EC]'
                    : 'bg-[#EDE6DA] text-[#2E2A26] hover:bg-[#D9D4C7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-[12px] bg-[#EDE6DA]/55 border border-[#D9D4C7] overflow-hidden flex flex-col"
            >
              <SiteImage
                src={post.image}
                alt={post.title}
                zoomOnHover
                containerClassName="aspect-[16/10]"
              />
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="text-xs text-[#7A7268] mb-2">
                  {post.category} · {post.date} · {post.readTime}
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#3B4A2F] group-hover:text-[#C2603B] transition-colors mb-2.5">
                  {post.title}
                </h2>
                <p className="text-sm text-[#7A7268] leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2603B]">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
