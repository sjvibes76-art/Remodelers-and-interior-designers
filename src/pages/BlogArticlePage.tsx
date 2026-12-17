import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS, BRAND_INFO } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';

export function BlogArticlePage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) ?? BLOG_POSTS[0];

  usePageSeo(`${post.title} | ${BRAND_INFO.name}`, post.excerpt);

  return (
    <article className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Breadcrumbs
            items={[
              { label: 'Design Journal', to: '/blog' },
              { label: post.category },
            ]}
          />
          <p className="text-xs font-medium text-[#C2603B] mb-2">
            {post.category} · {post.date} · {post.readTime}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#3B4A2F] leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-sm text-[#7A7268]">By {post.author}</p>
        </div>

        <SiteImage
          src={post.image}
          alt={post.title}
          containerClassName="aspect-[16/9] rounded-[12px] border border-[#D9D4C7]"
        />

        <p className="text-lg text-[#2E2A26] leading-relaxed font-medium border-b border-[#D9D4C7] pb-6">
          {post.excerpt}
        </p>

        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">{sec.heading}</h2>
              <p className="text-base text-[#2E2A26] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="rounded-[12px] bg-[#EDE6DA] border border-[#D9D4C7] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#3B4A2F]">
              Planning a Renovation This Year?
            </h3>
            <p className="text-sm text-[#7A7268] mt-1">
              Get a customized budget range or meet with our designers.
            </p>
          </div>
          <Link
            to="/consultation"
            className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-5 py-3 whitespace-nowrap shrink-0"
          >
            Book a Consultation
          </Link>
        </div>

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#3B4A2F] hover:text-[#C2603B]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>
      </div>
    </article>
  );
}
