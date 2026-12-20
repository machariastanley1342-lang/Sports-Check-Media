import {FormEvent, useState} from 'react';
import {Heart, Trash2} from 'lucide-react';

export interface ReaderComment {
  id: string;
  targetId: string;
  author: string;
  body: string;
  createdAt: string;
  likes: number;
  likedByMe?: boolean;
}

interface CommentsSectionProps {
  targetId: string;
  title?: string;
  comments: ReaderComment[];
  onAddComment: (targetId: string, author: string, body: string) => void;
  onToggleCommentLike: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
  inputIdPrefix?: string;
}

export function CommentsSection({
  targetId,
  title = 'Comments',
  comments,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
  inputIdPrefix = 'comment',
}: CommentsSectionProps) {
  const [author, setAuthor] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanBody = body.trim();
    if (!cleanBody) {
      setError('Write a comment before posting.');
      return;
    }
    const cleanAuthor = author.trim() || 'Reader';
    onAddComment(targetId, cleanAuthor, cleanBody);
    setBody('');
    setError('');
  };

  return (
    <div id={`${inputIdPrefix}-section-${targetId}`} className="pt-6 border-t border-[#E4E7EC]">
      <div className="flex items-baseline justify-between mb-4">
        <h3 className="font-display text-xl font-bold text-[#111318]">
          {title}{' '}
          <span className="font-mono-num text-base font-normal text-[#687082]">
            ({comments.length})
          </span>
        </h3>
        <span className="text-xs text-[#687082]">Be respectful and stay on topic</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 mb-6 bg-[#F8F9FA] p-4 rounded-md border border-[#E4E7EC]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor={`${inputIdPrefix}-name-${targetId}`}
              className="sr-only"
            >
              Your name
            </label>
            <input
              id={`${inputIdPrefix}-name-${targetId}`}
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name (optional)"
              maxLength={40}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#D0D5DD] rounded-md text-[#111318] placeholder:text-[#687082] focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`${inputIdPrefix}-body-${targetId}`}
            className="sr-only"
          >
            Write a comment
          </label>
          <textarea
            id={`${inputIdPrefix}-body-${targetId}`}
            rows={3}
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setError('');
            }}
            placeholder="Share your take on the match or story..."
            maxLength={500}
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#D0D5DD] rounded-md text-[#111318] placeholder:text-[#687082] focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
          />
          {error && <p className="text-xs text-[#C1121F] mt-1">{error}</p>}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[11px] text-[#687082]">
            {body.length}/500
          </span>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-[#C1121F] rounded-md transition-colors"
          >
            Post comment
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <p className="text-sm text-[#687082] py-4 text-center">
          No comments yet. Start the conversation above.
        </p>
      ) : (
        <div className="divide-y divide-[#E4E7EC]">
          {comments.map((c) => (
            <div key={c.id} className="py-4">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="text-xs">
                  <strong className="font-semibold text-[#111318]">{c.author}</strong>
                  <span className="mx-1.5 text-[#687082]" aria-hidden="true">·</span>
                  <span className="text-[#687082]">{c.createdAt}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteComment(c.id)}
                  aria-label="Delete comment"
                  className="text-[#687082] hover:text-[#C1121F] transition-colors p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-sm text-[#323743] leading-relaxed mb-2 whitespace-pre-line">
                {c.body}
              </p>

              <button
                type="button"
                onClick={() => onToggleCommentLike(c.id)}
                className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                  c.likedByMe
                    ? 'text-[#C1121F] font-semibold'
                    : 'text-[#687082] hover:text-[#111318]'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${c.likedByMe ? 'fill-[#C1121F]' : ''}`}
                  aria-hidden="true"
                />
                <span className="font-mono-num">{c.likes}</span>
                <span>{c.likedByMe ? 'Liked' : 'Like'}</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
