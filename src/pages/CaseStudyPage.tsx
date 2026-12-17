import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_INFO, PROJECTS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SiteImage } from '../components/SiteImage';
import { usePageSeo } from '../components/SeoHead';

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

  usePageSeo(
    `${project.title} Case Study | ${BRAND_INFO.name}`,
    `${project.summary} Completed in ${project.timeline} (${project.budgetRange}).`
  );

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs
            items={[
              { label: 'Projects', to: '/projects' },
              { label: project.title },
            ]}
          />
          <p className="text-sm font-medium text-[#C2603B] mb-2">
            {project.category} Case Study · {project.neighborhood}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] max-w-4xl mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#7A7268] max-w-3xl leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Key Specs Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#D9D4C7] py-6">
          <div>
            <p className="text-xs text-[#7A7268]">Location</p>
            <p className="font-display text-lg font-semibold text-[#3B4A2F]">{project.neighborhood}</p>
          </div>
          <div>
            <p className="text-xs text-[#7A7268]">Scope Area</p>
            <p className="font-display text-lg font-semibold text-[#3B4A2F] tabular-nums">{project.sqft}</p>
          </div>
          <div>
            <p className="text-xs text-[#7A7268]">Build Timeline</p>
            <p className="font-display text-lg font-semibold text-[#3B4A2F] tabular-nums">{project.timeline}</p>
          </div>
          <div>
            <p className="text-xs text-[#7A7268]">Investment Range</p>
            <p className="font-display text-lg font-semibold text-[#C2603B] tabular-nums">{project.budgetRange}</p>
          </div>
        </div>

        {/* Interactive Before/After Comparison */}
        <BeforeAfterSlider
          beforeImage={project.beforeImage}
          afterImage={project.afterImage}
          beforeAlt={`${project.title} before remodeling`}
          afterAlt={`${project.title} completed remodel`}
          aspectClass="aspect-[16/9]"
        />

        {/* Goals, Challenges & Materials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="rounded-[12px] bg-[#EDE6DA]/70 border border-[#D9D4C7] p-6 space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#3B4A2F]">Client Goals</h2>
            <ul className="space-y-2.5 text-sm text-[#2E2A26]">
              {project.clientGoals.map((goal) => (
                <li key={goal} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#C2603B] shrink-0 mt-0.5" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[12px] bg-[#EDE6DA]/70 border border-[#D9D4C7] p-6 space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#3B4A2F]">Architectural Challenges</h2>
            <ul className="space-y-2.5 text-sm text-[#2E2A26]">
              {project.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-2">
                  <span className="text-[#C2603B] font-semibold">·</span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[12px] bg-[#EDE6DA]/70 border border-[#D9D4C7] p-6 space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#3B4A2F]">Materials Specified</h2>
            <ul className="space-y-2.5 text-sm text-[#2E2A26]">
              {project.materialsUsed.map((mat) => (
                <li key={mat} className="flex items-start gap-2">
                  <span className="text-[#3B4A2F] font-semibold">·</span>
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Project Gallery */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#3B4A2F]">Project Photo Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.galleryImages.map((img, i) => (
              <figure key={i} className="rounded-[12px] overflow-hidden border border-[#D9D4C7] bg-[#EDE6DA]/40">
                <SiteImage src={img.src} alt={img.caption} containerClassName="aspect-[4/3]" />
                <figcaption className="p-4 text-xs text-[#7A7268]">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Client Testimonial */}
        <div className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-8 sm:p-10 space-y-4">
          <blockquote className="font-display text-2xl leading-relaxed">
            &ldquo;{project.testimonial.quote}&rdquo;
          </blockquote>
          <p className="text-sm text-[#E9D3C6]">
            — {project.testimonial.author}, {project.testimonial.location}
          </p>
          <div className="pt-2">
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3 transition-colors"
            >
              <span>Plan a Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Related Projects */}
        <section className="pt-4 border-t border-[#D9D4C7]">
          <h2 className="font-display text-2xl font-semibold text-[#3B4A2F] mb-6">
            More Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/projects/${item.slug}`}
                className="group rounded-[12px] border border-[#D9D4C7] bg-[#EDE6DA]/50 p-5 flex items-center gap-5"
              >
                <SiteImage
                  src={item.afterImage}
                  alt={item.title}
                  containerClassName="w-28 h-24 rounded-[10px] shrink-0"
                />
                <div>
                  <p className="text-xs text-[#7A7268]">{item.neighborhood}</p>
                  <h3 className="font-display text-lg font-semibold text-[#3B4A2F] group-hover:text-[#C2603B]">
                    {item.title}
                  </h3>
                  <span className="text-xs text-[#C2603B] font-medium">Read Case Study &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
