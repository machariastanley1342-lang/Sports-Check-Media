import {ArrowRight, Bookmark} from 'lucide-react';
import {ArticleItem} from '../types/sports';
import {EditorialImage} from './EditorialImage';

interface HeroSectionProps {
  leadArticle: ArticleItem;
  sideArticles: ArticleItem[];
  savedArticleIds: string[];
  onOpenArticle: (article: ArticleItem) => void;
  onToggleSave: (articleId: string) => void;
}

export function HeroSection({
  leadArticle,
  sideArticles,
  savedArticleIds,
  onOpenArticle,
  onToggleSave,
}: HeroSectionProps) {
  const isLeadSaved = savedArticleIds.includes(leadArticle.id);

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 border-b border-[#E4E7EC]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Tier 1: Lead Story (8 columns) */}
        <article className="lg:col-span-8 flex flex-col">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onOpenArticle(leadArticle)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenArticle(leadArticle);
              }
            }}
            className="group relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] rounded-md overflow-hidden bg-[#111318] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] focus-visible:ring-offset-2"
          >
            <EditorialImage
              src={leadArticle.image}
              alt={leadArticle.imageAlt || leadArticle.title}
              label={leadArticle.sport}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 text-white">
              <div className="flex items-center gap-2 text-xs text-white/80 mb-3">
                <span className="font-semibold text-[#F87171]">Lead Report</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.sport}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readTime}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.02] tracking-tight text-white max-w-2xl mb-3">
                {leadArticle.title}
              </h1>

              <p className="text-sm sm:text-base text-white/85 max-w-[60ch] leading-relaxed mb-5">
                {leadArticle.deck}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/20">
                <span className="text-xs text-white/80">
                  By <strong className="font-semibold text-white">{leadArticle.author}</strong> · {leadArticle.authorRole}
                </span>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(leadArticle.id);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white transition-colors"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isLeadSaved ? 'fill-white text-white' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isLeadSaved ? 'Saved' : 'Save story'}</span>
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:translate-x-0.5 transition-transform">
                    <span>Read report</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Tier 2: Right Editorial Rail (4 columns) */}
        <aside className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between pb-3 border-b border-[#111318]">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#111318]">
                Today’s Edition
              </h2>
              <span className="text-xs text-[#687082]">Sun, 20 Dec</span>
            </div>

            <div className="divide-y divide-[#E4E7EC]">
              {sideArticles.map((article, index) => {
                const isSaved = savedArticleIds.includes(article.id);
                return (
                  <article key={article.id} className="py-5 first:pt-4 last:pb-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#687082] mb-1.5">
                      <span>
                        <span className="font-mono-num text-[#C1121F] font-semibold mr-1.5">
                          0{index + 1}.
                        </span>
                        {article.sport} · {article.publishedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSave(article.id)}
                        aria-label={isSaved ? 'Remove saved story' : 'Save story'}
                        className="text-[#687082] hover:text-[#111318] transition-colors p-1 -mr-1"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#C1121F] text-[#C1121F]' : ''}`}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="text-left group block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] rounded-sm"
                    >
                      <h3 className="font-display text-[22px] leading-[1.15] font-bold text-[#111318] group-hover:text-[#C1121F] transition-colors mb-1.5">
                        {article.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#4B5262] leading-relaxed line-clamp-2 mb-2">
                        {article.deck}
                      </p>
                      <span className="text-xs text-[#687082]">
                        {article.author} · {article.readTime}
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#4B5262]">
            <span>Updated throughout the matchday</span>
            <a
              href="#stories"
              className="font-semibold text-[#111318] hover:text-[#C1121F] transition-colors whitespace-nowrap"
            >
              All stories
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
