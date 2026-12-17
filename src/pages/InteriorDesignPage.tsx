import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Palette, RotateCcw } from 'lucide-react';
import {
  BRAND_INFO,
  DESIGN_QUIZ_QUESTIONS,
  IMAGES,
  INTERIOR_DESIGN_PACKAGES,
  STYLE_GUIDE_PROFILES,
} from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { calculateStyleQuizResult, type DesignStyleId } from '../utils/remodelLogic';
import { usePageSeo } from '../components/SeoHead';

const ALL_STYLES: DesignStyleId[] = [
  'Transitional',
  'Modern',
  'Traditional',
  'Farmhouse',
  'Scandinavian',
  'Coastal',
];

export function InteriorDesignPage() {
  usePageSeo(
    `Interior Design Studio & Style Quiz | ${BRAND_INFO.name}`,
    `Explore E-Design, Full Room Design, and Whole-Home interior design packages, material mood boards, and our interactive 6-style design quiz.`
  );

  const [activeGuideStyle, setActiveGuideStyle] = useState<DesignStyleId>('Transitional');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, DesignStyleId>>({});
  const [quizComplete, setQuizComplete] = useState(false);

  const answeredList = DESIGN_QUIZ_QUESTIONS.map((q) => quizAnswers[q.id]).filter(
    (v): v is DesignStyleId => Boolean(v)
  );
  const allAnswered = answeredList.length === DESIGN_QUIZ_QUESTIONS.length;
  const quizResult = calculateStyleQuizResult(answeredList);
  const resultProfile = STYLE_GUIDE_PROFILES[quizResult.primaryStyle];
  const guideProfile = STYLE_GUIDE_PROFILES[activeGuideStyle];

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Intro */}
        <div>
          <Breadcrumbs items={[{ label: 'Interior Design Studio' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-[#C2603B]">Interior Design Studio</p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B4A2F] leading-tight">
                Layered Interiors With Tactile Warmth &amp; Longevity
              </h1>
              <p className="text-base sm:text-lg text-[#7A7268] leading-relaxed">
                From virtual E-Design room plans to full-service custom furnishings and architectural
                finishes, our NCIDQ-certified designers curate spaces that feel collected and livable.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#style-quiz"
                  className="rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3.5 transition-colors"
                >
                  Take the Style Quiz
                </a>
                <Link
                  to="/consultation?service=Interior+Design"
                  className="rounded-[12px] border border-[#D9D4C7] hover:bg-[#EDE6DA] text-[#3B4A2F] text-sm font-medium px-5 py-3.5 transition-colors"
                >
                  Book Design Discovery
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                src={IMAGES.moodboardFlatlay}
                alt="Interior design flatlay mood board with travertine stone, terracotta tile, olive linen, brass hardware, and floor plan"
                containerClassName="rounded-[12px] aspect-[4/3] border border-[#D9D4C7]"
              />
            </div>
          </div>
        </div>

        {/* 1. Design Packages */}
        <section>
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#C2603B] mb-2">Studio Offerings</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F]">
              Interior Design Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {INTERIOR_DESIGN_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="rounded-[12px] bg-[#EDE6DA]/60 border border-[#D9D4C7] p-7 flex flex-col"
              >
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-display text-2xl font-semibold text-[#3B4A2F]">{pkg.name}</h3>
                  <span className="text-xs text-[#7A7268]">{pkg.timeline}</span>
                </div>
                <p className="text-lg font-semibold text-[#C2603B] mb-3 tabular-nums">{pkg.price}</p>
                <p className="text-sm text-[#7A7268] leading-relaxed mb-5">{pkg.description}</p>
                <ul className="space-y-2.5 text-sm text-[#2E2A26] flex-1 mb-6">
                  {pkg.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#C2603B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/consultation?package=${encodeURIComponent(pkg.name)}`}
                  className="rounded-[12px] bg-[#3B4A2F] hover:bg-[#2B3822] text-[#F7F3EC] text-center text-sm font-medium py-3 px-4 transition-colors"
                >
                  Select {pkg.name}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Mood Board & Interactive Style Guide */}
        <section className="rounded-[12px] bg-[#EDE6DA] border border-[#D9D4C7] p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C2603B]">
                <Palette className="w-4 h-4" />
                <span>Curated Studio Style Guide</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#3B4A2F]">
                Explore Our 6 Signature Aesthetics
              </h2>
              <p className="text-sm text-[#7A7268] leading-relaxed">
                Select an architectural style below to inspect the core materials, cabinetry silhouettes,
                and color stories we pair together.
              </p>

              <div className="flex flex-wrap gap-2">
                {ALL_STYLES.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setActiveGuideStyle(style)}
                    className={`px-3.5 py-2 rounded-[10px] text-xs font-medium transition-colors ${
                      activeGuideStyle === style
                        ? 'bg-[#3B4A2F] text-[#F7F3EC]'
                        : 'bg-[#F7F3EC] text-[#2E2A26] border border-[#D9D4C7] hover:bg-white'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[12px] bg-[#F7F3EC] border border-[#D9D4C7] p-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#C2603B]">{guideProfile.subtitle}</p>
                <h3 className="font-display text-2xl font-semibold text-[#3B4A2F] mt-1">
                  {guideProfile.title}
                </h3>
              </div>
              <p className="text-sm text-[#2E2A26] leading-relaxed">{guideProfile.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-xs font-medium text-[#7A7268] mb-2">Key Materials</p>
                  <ul className="space-y-1.5 text-sm text-[#2E2A26]">
                    {guideProfile.materials.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C2603B]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#7A7268] mb-2">Color Swatch Story</p>
                  <div className="flex items-center gap-3">
                    {guideProfile.palette.map((hex) => (
                      <div key={hex} className="space-y-1 text-center">
                        <div
                          className="w-11 h-11 rounded-[10px] border border-[#D9D4C7]"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                        <span className="block text-[10px] text-[#7A7268] font-mono">{hex}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Design Style Quiz */}
        <section id="style-quiz" className="scroll-mt-24">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-sm font-medium text-[#C2603B] mb-2">Interactive Discovery</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B4A2F] mb-3">
                What Is Your Remodeling &amp; Design Style?
              </h2>
              <p className="text-sm sm:text-base text-[#7A7268]">
                Answer four quick questions to reveal your primary aesthetic across Modern, Traditional,
                Farmhouse, Scandinavian, Transitional, or Coastal.
              </p>
            </div>

            {!quizComplete ? (
              <div className="space-y-8">
                {DESIGN_QUIZ_QUESTIONS.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="rounded-[12px] bg-[#EDE6DA]/50 border border-[#D9D4C7] p-6 sm:p-7"
                  >
                    <h3 className="font-display text-xl font-semibold text-[#3B4A2F] mb-4">
                      0{qIdx + 1}. {q.question}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {q.options.map((opt) => {
                        const selected = quizAnswers[q.id] === opt.style;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.style }))
                            }
                            className={`text-left rounded-[12px] p-4 border text-sm transition-colors ${
                              selected
                                ? 'bg-[#3B4A2F] text-[#F7F3EC] border-[#3B4A2F]'
                                : 'bg-[#F7F3EC] text-[#2E2A26] border-[#D9D4C7] hover:border-[#3B4A2F]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#7A7268] tabular-nums">
                    {answeredList.length} of {DESIGN_QUIZ_QUESTIONS.length} questions answered
                  </p>
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={() => setQuizComplete(true)}
                    className={`rounded-[12px] px-7 py-3.5 text-sm font-medium transition-colors ${
                      allAnswered
                        ? 'bg-[#C2603B] hover:bg-[#A84E2D] text-white'
                        : 'bg-[#D9D4C7] text-[#7A7268] cursor-not-allowed'
                    }`}
                  >
                    Reveal My Design Style
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-[12px] bg-[#3B4A2F] text-[#F7F3EC] p-8 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#E9D3C6]">Your Personalized Style Profile</p>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
                      {resultProfile.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizComplete(false);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-[#E9D3C6] hover:text-white border border-[#F7F3EC]/25 rounded-lg px-3 py-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Quiz</span>
                  </button>
                </div>

                <p className="text-base text-[#F7F3EC]/90 leading-relaxed">{resultProfile.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#F7F3EC]/15">
                  <div>
                    <p className="text-xs text-[#E9D3C6] mb-2">Recommended Studio Materials</p>
                    <ul className="space-y-1.5 text-sm">
                      {resultProfile.materials.map((mat) => (
                        <li key={mat} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#E9D3C6]" />
                          <span>{mat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs text-[#E9D3C6] mb-2">Signature Palette</p>
                    <div className="flex gap-3">
                      {resultProfile.palette.map((hex) => (
                        <div
                          key={hex}
                          className="w-10 h-10 rounded-[10px] border border-[#F7F3EC]/30"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to={`/consultation?style=${encodeURIComponent(quizResult.primaryStyle)}`}
                    className="inline-flex items-center gap-2 rounded-[12px] bg-[#C2603B] hover:bg-[#A84E2D] text-white text-sm font-medium px-6 py-3.5 transition-colors"
                  >
                    <span>Book a {quizResult.primaryStyle} Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 rounded-[12px] border border-[#F7F3EC]/35 hover:bg-[#F7F3EC]/10 text-[#F7F3EC] text-sm font-medium px-5 py-3.5 transition-colors"
                  >
                    <span>Browse Completed Rooms</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
