import Parser from 'rss-parser';
import { FeedArticle, FeedSource, TopicConfig } from './types';

const parser = new Parser({
  customFields: {
    item: [
      ['itunes:summary', 'itunesSummary'],
      ['itunes:duration', 'itunesDuration'],
    ],
  },
  timeout: 10000,
});

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateToSentences(text: string, maxSentences: number = 3): string {
  const sentences = text.match(/[^.!?]+[.!?]+/g);
  if (!sentences) return text.slice(0, 300);
  return sentences.slice(0, maxSentences).join(' ').trim();
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}t ${m}m`;
  return `${m} min`;
}

function parseDuration(raw: string): string | undefined {
  if (!raw) return undefined;
  const num = parseInt(raw, 10);
  if (!isNaN(num) && num > 60) return formatDuration(num);
  // HH:MM:SS format
  const parts = raw.split(':').map(Number);
  if (parts.length === 3) {
    return formatDuration(parts[0] * 3600 + parts[1] * 60 + parts[2]);
  }
  if (parts.length === 2) {
    return formatDuration(parts[0] * 60 + parts[1]);
  }
  return undefined;
}

async function fetchFeed(
  source: FeedSource,
  topicId: string,
): Promise<FeedArticle[]> {
  try {
    const feed = await parser.parseURL(source.url);
    return (feed.items || []).map((item) => {
      const isPodcast = source.type === 'podcast';
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ext = item as any;
      const rawSummary =
        (isPodcast && ext.itunesSummary) ||
        item.contentSnippet ||
        item.content ||
        item.summary ||
        '';
      const summary = truncateToSentences(stripHtml(rawSummary));
      const duration = isPodcast ? parseDuration(ext.itunesDuration) : undefined;

      return {
        title: item.title || 'Uten tittel',
        summary,
        link: item.link || '',
        sourceName: source.name,
        publishedAt: item.isoDate || item.pubDate || new Date().toISOString(),
        topicId,
        isPodcast,
        duration,
        lang: source.lang,
      };
    });
  } catch (error) {
    console.error(`Failed to fetch feed: ${source.name} (${source.url})`, error);
    return [];
  }
}

export async function fetchAllFeeds(
  topicConfigs: TopicConfig[],
): Promise<Record<string, FeedArticle[]>> {
  const result: Record<string, FeedArticle[]> = {};

  const promises = topicConfigs.map(async (topic) => {
    const feedPromises = topic.feeds.map((feed) =>
      fetchFeed(feed, topic.id),
    );
    const feedResults = await Promise.all(feedPromises);
    const allArticles = feedResults
      .flat()
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      )
      .slice(0, 50);

    result[topic.id] = allArticles;
  });

  await Promise.all(promises);
  return result;
}
