export interface FeedSource {
  name: string;
  url: string;
  homepage: string;
  type: 'rss' | 'podcast';
  lang?: 'de' | 'en';
}

export interface TopicConfig {
  id: string;
  label: string;
  maxArticles: number;
  feeds: FeedSource[];
}

export interface FeedArticle {
  title: string;
  summary: string;
  link: string;
  sourceName: string;
  publishedAt: string;
  topicId: string;
  isPodcast: boolean;
  duration?: string;
  lang?: 'de' | 'en';
}

export interface FeedsApiResponse {
  topics: Record<string, FeedArticle[]>;
  lastUpdated: string;
}
