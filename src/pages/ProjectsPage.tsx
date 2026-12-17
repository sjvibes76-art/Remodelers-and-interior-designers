import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Maximize2, X } from 'lucide-react';
import { BRAND_INFO, GALLERY_ITEMS, PROJECTS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { useFavorites } from '../context/FavoritesContext';
import { filterGalleryItems } from '../utils/remodelLogic';
import { usePageSeo } from '../components/SeoHead';

const CATEGORIES = ['All', 'Kitchen', 'Bathroom', 'Living Room', 'Basement', 'Whole Home', 'Exterior'];

export function ProjectsPage() {
  usePageSeo(
    `Portfolio & Before/After Transformations | ${BRAND_INFO.name}`,
    `Browse our completed kitchen, bathroom, living room, basement, and whole-home remodeling projects across ${BRAND_INFO.cityState}.`
  );

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();

  const visibleItems = filterGalleryItems(GALLERY_ITEMS, selectedCategory, favoritesOnly, favoriteIds);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Breadcrumbs items={[{ label: 'Projects & Portfolio' }]} />
          <div className="max-w-3xl mb-8">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Portfolio &amp; Case Studies</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] mb-4">
              Crafted Spaces Across Austin
            </h1>
            <p className="text-base sm:text-lg text-[#7A7268] leading-relaxed">
              Filter by room type, save inspiring finishes to your favorites list, inspect photos full-screen,
              or drag our before-and-after comparisons.
            </p>
          </div>

          {/* Filter & Favorites Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D9D4C7]">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-[#3B4A2F] text-[#F7F3EC]'
                      : 'bg-[#EDE6DA] text-[#2E2A26] hover:bg-[#D9D4C7]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setFavoritesOnly((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-xs sm:text-sm font-medium border transition-colors ${
                favoritesOnly
                  ? 'bg-[#C2603B] text-white border-[#C2603B]'
                  : 'bg-white text-[#3B4A2F] border-[#D9D4C7] hover:bg-[#EDE6DA]'
              }`}
            >
              <Heart className={`w-4 h-4 ${favoritesOnly ? 'fill-current' : ''}`} />
              <span className="tabular-nums">Saved Favorites ({favoriteIds.length})</span>
            </button>
          </div>

          {/* Masonry-style Grid (or clean CSS Grid when filtered) */}
          {visibleItems.length > 0 ? (
            <div
              className={
                selectedCategory === 'All' && !favoritesOnly
                  ? 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 pt-8'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8'
              }
            >
              {visibleItems.map((item) => {
                const saved = isFavorite(item.id);
                const aspectClass =
                  selectedCategory === 'All' && !favoritesOnly
                    ? item.aspect === 'tall'
                      ? 'aspect-[3/4]'
                      : item.aspect === 'wide'
                        ? 'aspect-[4/3]'
                        : 'aspect-square'
                    : 'aspect-[4/3]';

                return (
                  <article
                    key={item.id}
                    className="break-inside-avoid group rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] overflow-hidden flex flex-col"
                  >
                    <div className="relative">
                      <SiteImage
                        src={item.image}
                        alt={item.title}
                        zoomOnHover
                        containerClassName={aspectClass}
                      />

                      <div className="absolute top-3 right-3 flex items-center gap-2">
                        <button
                          type="button"
                          aria-pressed={saved}
                          onClick={() => toggleFavorite(item.id)}
                          aria-label={saved ? `Remove ${item.title} from favorites` : `Save ${item.title} to favorites`}
                          className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
                            saved
                              ? 'bg-[#C2603B] text-white'
                              : 'bg-[#F7F3EC]/90 text-[#3B4A2F] hover:bg-white'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          aria-label={`Open ${item.title} in lightbox`}
                          className="w-9 h-9 rounded-full bg-[#F7F3EC]/90 hover:bg-white text-[#3B4A2F] flex items-center justify-center shadow-md transition-colors"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#7A7268]">
                          {item.category} · {item.location}
                        </p>
                        <h2 className="font-display text-lg font-semibold text-[#3B4A2F] mt-0.5">
                          {item.title}
                        </h2>
                      </div>
                      <Link
                        to={`/projects/${item.caseStudySlug}`}
                        aria-label={`View case study for ${item.title}`}
                        className="shrink-0 w-9 h-9 rounded-full border border-[#D9D4C7] hover:bg-[#3B4A2F] hover:text-white flex items-center justify-center text-[#3B4A2F] transition-colors"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-16 text-center rounded-[12px] border border-dashed border-[#D9D4C7] mt-8 space-y-3">
              <p className="font-display text-xl text-[#3B4A2F]">No matching projects in this view.</p>
              <p className="text-sm text-[#7A7268]">
                {favoritesOnly
                  ? 'Tap the heart icon on any gallery photo to save inspiration here.'
                  : 'Try selecting All categories.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setFavoritesOnly(false);
                }}
                className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] text-sm font-medium px-4 py-2.5"
              >
                Show All Gallery Photos
              </button>
            </div>
          )}
        </div>

        {/* Before & After Interactive Comparison Sliders */}
        <section className="pt-8 border-t border-[#D9D4C7]">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-medium text-[#C2603B] mb-1">Interactive Comparisons</p>
            <h2 className="font-display text-3xl font-semibold text-[#3B4A2F]">
              Drag to Compare Before &amp; After
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROJECTS.slice(0, 2).map((proj) => (
              <div key={proj.id} className="space-y-4">
                <BeforeAfterSlider
                  beforeImage={proj.beforeImage}
                  afterImage={proj.afterImage}
                  beforeAlt={`${proj.title} before remodeling`}
                  afterAlt={`${proj.title} completed remodel`}
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#3B4A2F]">{proj.title}</h3>
                    <p className="text-xs text-[#7A7268] tabular-nums">
                      {proj.neighborhood} · {proj.timeline} · {proj.budgetRange}
                    </p>
                  </div>
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2603B] hover:underline"
                  >
                    <span>Full Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-[12px] bg-[#F7F3EC] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo lightbox"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#2E2A26]/80 text-white flex items-center justify-center hover:bg-[#C2603B]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-cover"
            />
            <div className="p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#7A7268]">
                  {lightboxItem.category} · {lightboxItem.location}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#3B4A2F]">
                  {lightboxItem.title}
                </h3>
              </div>
              <Link
                to={`/projects/${lightboxItem.caseStudySlug}`}
                onClick={() => setLightboxItem(null)}
                className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-5 py-2.5"
              >
                Open Case Study
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
