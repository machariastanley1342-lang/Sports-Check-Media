import {ArrowLeft, Trash2} from 'lucide-react';
import {ArticleItem, ScheduleFixture} from '../types/sports';

interface SavedViewProps {
  savedArticles: ArticleItem[];
  trackedFixtures: ScheduleFixture[];
  onBack: () => void;
  onOpenArticle: (article: ArticleItem) => void;
  onRemoveArticle: (id: string) => void;
  onRemoveFixture: (id: string) => void;
}

export function SavedView({
  savedArticles,
  trackedFixtures,
  onBack,
  onOpenArticle,
  onRemoveArticle,
  onRemoveFixture,
}: SavedViewProps) {
  const isEmpty = savedArticles.length === 0 && trackedFixtures.length === 0;

  return (
    <section className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[60vh]">
      <div className="pb-6 border-b border-[#111318] mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5262] hover:text-[#111318] mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to front page</span>
        </button>
        <h1 className="font-display text-4xl font-bold text-[#111318]">
          Saved Reading & Tracked Fixtures
        </h1>
        <p className="text-sm text-[#4B5262] mt-1">
          Stored privately on this device so you can pick up right where you left off.
        </p>
      </div>

      {isEmpty ? (
        <div className="py-16 text-center border border-[#E4E7EC] rounded-md bg-[#F8F9FA]">
          <h2 className="font-display text-2xl font-bold text-[#111318] mb-2">
            Nothing saved yet
          </h2>
          <p className="text-sm text-[#4B5262] max-w-md mx-auto mb-5">
            Bookmark any match report or click “Track” on an upcoming fixture to collect
            your personal sports briefing here.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-[#111318] hover:bg-[#C1121F] rounded-md transition-colors"
          >
            Explore today’s coverage
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111318] pb-2 border-b border-[#E4E7EC] mb-2">
              Saved Stories ({savedArticles.length})
            </h2>
            {savedArticles.length === 0 ? (
              <p className="text-sm text-[#687082] py-4">
                No bookmarked stories yet.
              </p>
            ) : (
              <div className="divide-y divide-[#E4E7EC]">
                {savedArticles.map((article) => (
                  <div
                    key={article.id}
                    className="py-4 flex items-start justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="text-left group min-w-0"
                    >
                      <div className="text-xs text-[#687082] mb-1">
                        <span className="text-[#C1121F] font-semibold">
                          {article.sport}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{article.publishedAt}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#111318] group-hover:text-[#C1121F] transition-colors leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#4B5262] mt-1 line-clamp-2">
                        {article.deck}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveArticle(article.id)}
                      aria-label={`Remove ${article.title}`}
                      className="p-2 text-[#687082] hover:text-[#C1121F] transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-[#111318] pb-2 border-b border-[#E4E7EC] mb-2">
              Tracked Fixtures ({trackedFixtures.length})
            </h2>
            {trackedFixtures.length === 0 ? (
              <p className="text-sm text-[#687082] py-4">
                No upcoming fixtures tracked yet.
              </p>
            ) : (
              <div className="divide-y divide-[#E4E7EC]">
                {trackedFixtures.map((fixture) => (
                  <div
                    key={fixture.id}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs text-[#687082] mb-0.5">
                        <span className="text-[#C1121F] font-semibold">
                          {fixture.sport}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{fixture.dateLabel} · {fixture.kickoff}</span>
                      </div>
                      <div className="font-display text-xl font-bold text-[#111318]">
                        {fixture.home} vs {fixture.away}
                      </div>
                      <div className="text-xs text-[#4B5262]">
                        {fixture.venue} · {fixture.broadcast}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveFixture(fixture.id)}
                      aria-label={`Untrack ${fixture.home} vs ${fixture.away}`}
                      className="p-2 text-[#687082] hover:text-[#C1121F] transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
