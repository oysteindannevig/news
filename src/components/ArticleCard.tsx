import { FeedArticle } from '@/lib/types';

function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = now - then;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m siden`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}t siden`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'i g\u00e5r';
  return `${days}d siden`;
}

interface ArticleCardProps {
  article: FeedArticle;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="border-b border-gray-100 py-4 last:border-b-0">
      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
      >
        <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
          {article.title}
        </h3>
      </a>
      {article.summary && (
        <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
          {article.summary}
        </p>
      )}
      <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
        <span className="font-medium text-gray-500">{article.sourceName}</span>
        {article.isPodcast && (
          <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
            Podcast
          </span>
        )}
        {article.duration && (
          <span>{article.duration}</span>
        )}
        <span className="ml-auto">{timeAgo(article.publishedAt)}</span>
      </div>
    </article>
  );
}
