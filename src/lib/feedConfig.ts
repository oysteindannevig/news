import { TopicConfig } from './types';

export const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export const DEFAULT_ARTICLES_PER_TOPIC = 5;

export const topics: TopicConfig[] = [
  {
    id: 'ai',
    label: 'AI',
    maxArticles: DEFAULT_ARTICLES_PER_TOPIC,
    feeds: [
      {
        name: 'Import AI',
        url: 'https://importai.substack.com/feed',
        homepage: 'https://importai.net/',
        type: 'rss',
      },
      {
        name: "Ben's Bites",
        url: 'https://bensbites.beehiiv.com/feed',
        homepage: 'https://bensbites.com/',
        type: 'rss',
      },
    ],
  },
  {
    id: 'geopolitikk',
    label: 'Geopolitikk',
    maxArticles: DEFAULT_ARTICLES_PER_TOPIC,
    feeds: [
      {
        name: 'Foreign Affairs',
        url: 'https://www.foreignaffairs.com/rss.xml',
        homepage: 'https://www.foreignaffairs.com/',
        type: 'rss',
      },
      {
        name: 'The Economist - Leaders',
        url: 'https://www.economist.com/leaders/rss.xml',
        homepage: 'https://www.economist.com/leaders',
        type: 'rss',
      },
      {
        name: 'The Economist - Finance',
        url: 'https://www.economist.com/finance-and-economics/rss.xml',
        homepage: 'https://www.economist.com/finance-and-economics',
        type: 'rss',
      },
    ],
  },
  {
    id: 'teknologi',
    label: 'Teknologi',
    maxArticles: DEFAULT_ARTICLES_PER_TOPIC,
    feeds: [
      {
        name: 'Hacker News',
        url: 'https://hnrss.org/frontpage',
        homepage: 'https://news.ycombinator.com/',
        type: 'rss',
      },
      {
        name: 'Ars Technica',
        url: 'https://feeds.arstechnica.com/arstechnica/index',
        homepage: 'https://arstechnica.com/',
        type: 'rss',
      },
    ],
  },
  {
    id: 'helse',
    label: 'Helse',
    maxArticles: DEFAULT_ARTICLES_PER_TOPIC,
    feeds: [
      {
        name: 'Huberman Lab',
        url: 'https://feeds.megaphone.fm/hubermanlab',
        homepage: 'https://www.hubermanlab.com/',
        type: 'podcast',
      },
      {
        name: 'ZOE Science & Nutrition',
        url: 'https://feeds.megaphone.fm/ZOELIMITED9301524082',
        homepage: 'https://zoe.com/learn',
        type: 'podcast',
      },
    ],
  },
  {
    id: 'r-fp',
    label: 'R / FP',
    maxArticles: DEFAULT_ARTICLES_PER_TOPIC,
    feeds: [
      {
        name: 'R Weekly',
        url: 'https://rweekly.org/feed.xml',
        homepage: 'https://rweekly.org/',
        type: 'rss',
      },
      {
        name: 'R-bloggers',
        url: 'https://www.r-bloggers.com/feed/',
        homepage: 'https://www.r-bloggers.com/',
        type: 'rss',
      },
    ],
  },
  {
    id: 'sveits',
    label: 'Sveits',
    maxArticles: DEFAULT_ARTICLES_PER_TOPIC,
    feeds: [
      {
        name: 'Swissinfo (EN)',
        url: 'https://cdn.prod.swi-services.ch/rss/eng/rssxml/top-news/rss',
        homepage: 'https://www.swissinfo.ch/eng',
        type: 'rss',
        lang: 'en',
      },
      {
        name: 'Swissinfo (DE)',
        url: 'https://cdn.prod.swi-services.ch/rss/ger/rssxml/top-news/rss',
        homepage: 'https://www.swissinfo.ch/ger',
        type: 'rss',
        lang: 'de',
      },
      {
        name: 'NZZ',
        url: 'https://www.nzz.ch/recent.rss',
        homepage: 'https://www.nzz.ch/',
        type: 'rss',
        lang: 'de',
      },
      {
        name: 'SRF News',
        url: 'https://www.srf.ch/news/bnf/rss/1646',
        homepage: 'https://www.srf.ch/news',
        type: 'rss',
        lang: 'de',
      },
    ],
  },
];
