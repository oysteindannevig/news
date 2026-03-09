import { FeedArticle } from '@/lib/types';
import ArticleCard from './ArticleCard';

interface TopicSectionProps {
  label: string;
  articles: FeedArticle[];
}

export default function TopicSection({ label, articles }: TopicSectionProps) {
  if (articles.length === 0) {
    return (
      <section className="mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-2">{label}</h2>
        <p className="text-sm text-gray-400 italic">Ingen artikler tilgjengelig</p>
      </section>
    );
  }

  return (
    <section className="mb-6">
      <h2 className="text-lg font-bold text-gray-800 mb-2">{label}</h2>
      <div>
        {articles.map((article, i) => (
          <ArticleCard key={`${article.link}-${i}`} article={article} />
        ))}
      </div>
    </section>
  );
}
