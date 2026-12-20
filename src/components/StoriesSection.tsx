import {Bookmark} from 'lucide-react';
import {ArticleItem, SportCategory} from '../types/sports';
import {EditorialImage} from './EditorialImage';

interface StoriesSectionProps {
  articles: ArticleItem[];
  selectedSport: SportCategory;
  onSelectSport: (sport: SportCategory) => void;
  savedArticleIds: string[];
  onOpenArticle: (article: ArticleItem) => void;
  onToggleSave: (articleId: string) => void;
}

const STORY_FILTERS: SportCategory[] = [
  'All',
  'Football',
  'Basketball',
  'Tennis',
  'Formula 1',
  'Athletics',
];

export function StoriesSection({
  articles,
  selectedSport,
  onSelectSport,
  savedArticleIds,
  onOpenArticle,
  onToggleSave,
}: StoriesSectionProps) {
  const filtered =
    selectedSport === 'All'
      ? articles.filter((a) => !a.featured)
      : articles.filter((a) => a.sport === selectedSport);

  const illustrated = filtered.filter((a) => Boolean(a.image));
  const briefs = filtered.filter((a) => !a.image);

  return (
    <section
      id="stories"
      aria-label="Latest Stories and Analysis"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E4E7EC]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-[#111318] mb-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318]">
            Features & Analysis
          </h2>
          <p className="text-sm text-[#4B5262] mt-1">
            Match reports, tactical breakdowns, and dispatches from our correspondents.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter stories by sport"
          className="flex items-center gap-1 p-1 bg-[#F4F5F7] rounded-lg overflow-x-auto no-scrollbar self-start md:self-auto"
        >
          {STORY_FILTERS.map((sport) => {
            const active = selectedSport === sport;
            return (
              <button
                key={sport}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSport(sport)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                  active
                    ? 'bg-white text-[#111318] shadow-xs font-semibold'
                    : 'text-[#4B5262] hover:text-[#111318]'
                }`}
              >
                {sport}
              </button>
            );
          })}
        </div>
      </div>

      {illustrated.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {illustrated.map((article) => {
            const isSaved = savedArticleIds.includes(article.id);
            return (
              <article key={article.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="block w-full aspect-[4/3] rounded-md overflow-hidden bg-[#181B22] mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] focus-visible:ring-offset-2"
                >
                  <EditorialImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    label={article.sport}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex items-center justify-between gap-2 text-xs text-[#687082] mb-2">
                  <span className="truncate">
                    <span className="text-[#C1121F] font-semibold">{article.sport}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleSave(article.id)}
                    aria-label={isSaved ? 'Remove from saved' : 'Save story'}
                    className="text-[#687082] hover:text-[#111318] transition-colors shrink-0 p-1 -mr-1"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#C1121F] text-[#C1121F]' : ''}`}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] rounded-sm"
                >
                  <h3 className="font-display text-2xl leading-[1.12] font-bold text-[#111318] group-hover:text-[#C1121F] transition-colors mb-2">
                    {article.title}
                  </h3>
                </button>

                <p className="text-sm text-[#4B5262] leading-relaxed mb-4 line-clamp-3 flex-1">
                  {article.deck}
                </p>

                <div className="pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#687082]">
                  <span>{article.author}</span>
                  <span>{article.readTime}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Secondary typographic broadsheet briefs (no images, crisp editorial hierarchy) */}
      {briefs.length > 0 && (
        <div className={illustrated.length > 0 ? 'mt-12 pt-8 border-t border-[#E4E7EC]' : ''}>
          <h3 className="font-display text-xl font-bold text-[#111318] mb-5">
            Desk Briefs & Notebooks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 divide-[#E4E7EC]">
            {briefs.map((brief, idx) => {
              const isSaved = savedArticleIds.includes(brief.id);
              return (
                <article
                  key={brief.id}
                  className="py-5 md:border-b md:border-[#E4E7EC] flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-[#687082] mb-1.5">
                      <span className="font-mono-num text-[#C1121F] font-semibold mr-2">
                        0{idx + 1}.
                      </span>
                      <span>{brief.sport}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{brief.publishedAt}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{brief.readTime}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(brief)}
                      className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] rounded-sm"
                    >
                      <h4 className="font-display text-xl leading-[1.15] font-bold text-[#111318] group-hover:text-[#C1121F] transition-colors mb-1.5">
                        {brief.title}
                      </h4>
                      <p className="text-sm text-[#4B5262] leading-relaxed line-clamp-2">
                        {brief.deck}
                      </p>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(brief.id)}
                    aria-label={isSaved ? 'Remove from saved' : 'Save brief'}
                    className="mt-1 shrink-0 p-1.5 text-[#687082] hover:text-[#111318] transition-colors"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isSaved ? 'fill-[#C1121F] text-[#C1121F]' : ''}`}
                    />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="py-12 text-center text-sm text-[#687082]">
          No stories match the selected filter.
        </div>
      )}
    </section>
  );
}
