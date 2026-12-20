import {useEffect} from 'react';
import {Bookmark, X} from 'lucide-react';
import {ArticleItem} from '../types/sports';
import {AdSlot} from './AdSlot';
import {CommentsSection, ReaderComment} from './CommentsSection';
import {EditorialImage} from './EditorialImage';
import {EngagementBar} from './EngagementBar';

interface ArticleModalProps {
  article: ArticleItem | null;
  isSaved: boolean;
  liked: boolean;
  likeCount: number;
  following: boolean;
  comments: ReaderComment[];
  consentMode: 'personalized' | 'non-personalized' | 'unset';
  onClose: () => void;
  onToggleSave: (articleId: string) => void;
  onToggleLike: (targetId: string) => void;
  onToggleFollow: () => void;
  onAddComment: (targetId: string, author: string, body: string) => void;
  onToggleCommentLike: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
}

export function ArticleModal({
  article,
  isSaved,
  liked,
  likeCount,
  following,
  comments,
  consentMode,
  onClose,
  onToggleSave,
  onToggleLike,
  onToggleFollow,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-[2px] p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[820px] bg-white sm:rounded-md shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-[#E4E7EC]">
          <span className="text-xs font-semibold text-[#C1121F] truncate">
            {article.kicker}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                isSaved
                  ? 'bg-[#111318] text-white border-[#111318]'
                  : 'bg-white text-[#111318] border-[#D0D5DD] hover:border-[#111318]'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`}
                aria-hidden="true"
              />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#4B5262] hover:bg-[#F4F5F7] hover:text-[#111318] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <article className="px-6 sm:px-10 py-8 sm:py-10">
          <div className="max-w-[65ch] mx-auto">
            <div className="text-xs text-[#687082] mb-3">
              <span>{article.sport}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{article.publishedAt}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h2
              id="article-modal-title"
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.05] text-[#111318] mb-4"
            >
              {article.title}
            </h2>

            <p className="text-base sm:text-lg text-[#4B5262] leading-relaxed mb-6">
              {article.deck}
            </p>

            <div className="flex items-center justify-between py-3.5 border-y border-[#E4E7EC] text-xs text-[#4B5262] mb-8">
              <span>
                By <strong className="font-semibold text-[#111318]">{article.author}</strong> —{' '}
                {article.authorRole}
              </span>
              <span className="text-[#687082]">Sports Check</span>
            </div>
          </div>

          {article.image && (
            <figure className="mb-8">
              <div className="aspect-[16/9] rounded-md overflow-hidden bg-[#181B22]">
                <EditorialImage
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  label={article.sport}
                  className="w-full h-full object-cover"
                />
              </div>
              {article.imageCaption && (
                <figcaption className="text-xs text-[#687082] mt-2.5 text-center">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {article.keyStats && article.keyStats.length > 0 && (
            <div className="max-w-[65ch] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 px-5 bg-[#F8F9FA] rounded-md border border-[#E4E7EC] mb-8">
              {article.keyStats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-[11px] text-[#687082] mb-0.5">{stat.label}</div>
                  <div className="font-mono-num text-base font-semibold text-[#111318]">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="max-w-[65ch] mx-auto space-y-5 text-[15px] sm:text-base text-[#1E222B] leading-[1.75]">
            {article.paragraphs.map((para, idx) => (
              <div key={idx}>
                <p className={idx === 0 ? 'editorial-dropcap' : ''}>{para}</p>
                {idx === 1 && (
                  <div className="my-7 pt-2">
                    <AdSlot variant="in-article" consentMode={consentMode} />
                  </div>
                )}
              </div>
            ))}

            {article.pullQuote && (
              <blockquote className="my-8 py-6 border-y border-[#E4E7EC] text-center">
                <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-[#111318] mb-2">
                  “{article.pullQuote.text}”
                </p>
                <footer className="text-xs text-[#687082]">
                  {article.pullQuote.attribution}
                </footer>
              </blockquote>
            )}

            <div className="pt-4">
              <EngagementBar
                title={article.title}
                liked={liked}
                likeCount={likeCount}
                commentCount={comments.length}
                showFollow
                following={following}
                onToggleLike={() => onToggleLike(article.id)}
                onToggleFollow={onToggleFollow}
                onFocusComments={() => {
                  const el = document.getElementById(`article-body-${article.id}`);
                  el?.scrollIntoView({behavior: 'smooth', block: 'center'});
                  el?.focus();
                }}
              />
            </div>

            <CommentsSection
              targetId={article.id}
              title="Reader Comments"
              comments={comments}
              inputIdPrefix="article"
              onAddComment={onAddComment}
              onToggleCommentLike={onToggleCommentLike}
              onDeleteComment={onDeleteComment}
            />
          </div>
        </article>
      </div>
    </div>
  );
}
