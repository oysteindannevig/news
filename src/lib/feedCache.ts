import { FeedArticle } from './types';
import { CACHE_TTL_MS } from './feedConfig';

interface CacheEntry {
  data: Record<string, FeedArticle[]>;
  timestamp: number;
}

let cache: CacheEntry | null = null;

export function getCached(): Record<string, FeedArticle[]> | null {
  if (!cache) return null;
  if (Date.now() - cache.timestamp > CACHE_TTL_MS) {
    cache = null;
    return null;
  }
  return cache.data;
}

export function setCache(data: Record<string, FeedArticle[]>): void {
  cache = { data, timestamp: Date.now() };
}

export function clearCache(): void {
  cache = null;
}
