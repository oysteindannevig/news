'use client';

interface RefreshButtonProps {
  onRefresh: () => void;
  loading: boolean;
}

export default function RefreshButton({ onRefresh, loading }: RefreshButtonProps) {
  return (
    <button
      onClick={onRefresh}
      disabled={loading}
      className="p-2 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-50"
      title="Oppdater feeds"
    >
      <svg
        className={`w-5 h-5 text-gray-600 ${loading ? 'animate-spin' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
    </button>
  );
}
