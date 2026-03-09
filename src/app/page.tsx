'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { FeedArticle, FeedsApiResponse } from '@/lib/types';
import { topics } from '@/lib/feedConfig';
import TopicFilter from '@/components/TopicFilter';
import TimePeriodFilter from '@/components/TimePeriodFilter';
import TopicSection from '@/components/TopicSection';
import RefreshButton from '@/components/RefreshButton';
import ArticleCountFilter from '@/components/ArticleCountFilter';
import SourcesPanel from '@/components/SourcesPanel';

const DISABLED_SOURCES_KEY = 'nyheter-disabled-sources';
const SWISS_LANG_KEY = 'nyheter-swiss-lang';

function loadDisabledSources(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const stored = localStorage.getItem(DISABLED_SOURCES_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
}

function saveDisabledSources(sources: Set<string>) {
  localStorage.setItem(DISABLED_SOURCES_KEY, JSON.stringify([...sources]));
}

function loadSwissLang(): 'en' | 'de' {
  if (typeof window === 'undefined') return 'en';
  return (localStorage.getItem(SWISS_LANG_KEY) as 'en' | 'de') || 'en';
}

export default function Home() {
  const [articles, setArticles] = useState<Record<string, FeedArticle[]>>({});
  const [selectedTopic, setSelectedTopic] = useState('alle');
  const [timePeriod, setTimePeriod] = useState(7);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSources, setShowSources] = useState(false);
  const [disabledSources, setDisabledSources] = useState<Set<string>>(new Set());
  const [swissLang, setSwissLang] = useState<'en' | 'de'>('en');
  const [articleCount, setArticleCount] = useState(5);

  useEffect(() => {
    setDisabledSources(loadDisabledSources());
    setSwissLang(loadSwissLang());
  }, []);

  const toggleSource = useCallback((sourceUrl: string) => {
    setDisabledSources((prev) => {
      const next = new Set(prev);
      if (next.has(sourceUrl)) {
        next.delete(sourceUrl);
      } else {
        next.add(sourceUrl);
      }
      saveDisabledSources(next);
      return next;
    });
  }, []);

  const handleSwissLangChange = useCallback((lang: 'en' | 'de') => {
    setSwissLang(lang);
    localStorage.setItem(SWISS_LANG_KEY, lang);
  }, []);

  const fetchFeeds = useCallback(async (force = false) => {
    setLoading(true);
    setError(null);
    try {
      const url = force ? '/api/feeds?force=true' : '/api/feeds';
      const res = await fetch(url);
      if (!res.ok) throw new Error('Kunne ikke hente feeds');
      const data: FeedsApiResponse = await res.json();
      setArticles(data.topics);
      setLastUpdated(data.lastUpdated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ukjent feil');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeeds();
  }, [fetchFeeds]);

  const topicList = topics.map((t) => ({ id: t.id, label: t.label }));

  const visibleTopics =
    selectedTopic === 'alle'
      ? topics
      : topics.filter((t) => t.id === selectedTopic);

  const cutoff = useMemo(
    () => timePeriod === 0 ? 0 : Date.now() - timePeriod * 24 * 60 * 60 * 1000,
    [timePeriod],
  );

  const filteredArticles = useMemo(() => {
    const result: Record<string, FeedArticle[]> = {};
    for (const [topicId, topicArticles] of Object.entries(articles)) {
      const topicFeeds = topics.find((t) => t.id === topicId)?.feeds || [];
      const disabledNames = topicFeeds
        .filter((f) => disabledSources.has(f.url))
        .map((f) => f.name);

      result[topicId] = topicArticles
        .filter((a) => {
          if (disabledNames.includes(a.sourceName)) return false;
          if (new Date(a.publishedAt).getTime() < cutoff) return false;
          if (a.lang && a.lang !== swissLang) return false;
          return true;
        })
        .slice(0, articleCount);
    }
    return result;
  }, [articles, cutoff, disabledSources, swissLang, articleCount]);

  return (
    <main className="max-w-2xl mx-auto px-4 py-6">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Nyheter</h1>
        <div className="flex items-center gap-2">
          {lastUpdated && (
            <span className="text-xs text-gray-400">
              {new Date(lastUpdated).toLocaleTimeString('no-NO', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          )}
          <button
            onClick={() => setShowSources(true)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            title="Administrer kilder"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </button>
          <RefreshButton onRefresh={() => fetchFeeds(true)} loading={loading} />
        </div>
      </header>

      <nav className="sticky top-0 bg-white py-2 z-10 mb-4 grid grid-cols-2 gap-2">
        <TopicFilter
          topics={topicList}
          selected={selectedTopic}
          onSelect={setSelectedTopic}
        />
        <TimePeriodFilter selected={timePeriod} onSelect={setTimePeriod} />
        <ArticleCountFilter selected={articleCount} onSelect={setArticleCount} />
        <select
          value={swissLang}
          onChange={(e) => handleSwissLangChange(e.target.value as 'en' | 'de')}
          className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          title="Sveits-nyheter språk"
        >
          <option value="en">Sveits: English</option>
          <option value="de">Sveits: Deutsch</option>
        </select>
      </nav>

      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      {loading && Object.keys(articles).length === 0 ? (
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-24 mb-3" />
              {[1, 2, 3].map((j) => (
                <div key={j} className="py-4 border-b border-gray-100">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-full mb-1" />
                  <div className="h-3 bg-gray-100 rounded w-2/3" />
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div>
          {visibleTopics.map((topic) => (
            <TopicSection
              key={topic.id}
              label={topic.label}
              articles={filteredArticles[topic.id] || []}
            />
          ))}
        </div>
      )}

      {showSources && (
        <SourcesPanel
          topics={topics}
          disabledSources={disabledSources}
          onToggleSource={toggleSource}
          onClose={() => setShowSources(false)}
        />
      )}
    </main>
  );
}
