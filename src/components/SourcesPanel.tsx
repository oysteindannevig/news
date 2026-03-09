'use client';

import { TopicConfig } from '@/lib/types';

interface SourcesPanelProps {
  topics: TopicConfig[];
  disabledSources: Set<string>;
  onToggleSource: (sourceUrl: string) => void;
  onClose: () => void;
}

export default function SourcesPanel({
  topics,
  disabledSources,
  onToggleSource,
  onClose,
}: SourcesPanelProps) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white w-full max-w-lg max-h-[80vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Kilder</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto p-4 space-y-5">
          {topics.map((topic) => (
            <div key={topic.id}>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                {topic.label}
              </h3>
              <div className="space-y-2">
                {topic.feeds.map((feed) => {
                  const isDisabled = disabledSources.has(feed.url);
                  return (
                    <div
                      key={feed.url}
                      className="flex items-center justify-between py-1.5"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <a
                          href={feed.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`text-sm font-medium truncate hover:text-blue-600 transition-colors ${
                            isDisabled ? 'text-gray-400 line-through' : 'text-gray-800'
                          }`}
                        >
                          {feed.name}
                        </a>
                        {feed.type === 'podcast' && (
                          <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-medium shrink-0">
                            Podcast
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => onToggleSource(feed.url)}
                        className={`shrink-0 ml-3 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          isDisabled
                            ? 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                        }`}
                      >
                        {isDisabled ? 'Av' : 'På'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
