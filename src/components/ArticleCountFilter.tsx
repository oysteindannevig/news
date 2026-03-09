'use client';

interface ArticleCountFilterProps {
  selected: number;
  onSelect: (count: number) => void;
}

export default function ArticleCountFilter({ selected, onSelect }: ArticleCountFilterProps) {
  return (
    <select
      value={selected}
      onChange={(e) => onSelect(Number(e.target.value))}
      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    >
      <option value={3}>3 per tema</option>
      <option value={5}>5 per tema</option>
      <option value={10}>10 per tema</option>
      <option value={20}>20 per tema</option>
    </select>
  );
}
