'use client';

interface TimePeriodFilterProps {
  selected: number;
  onSelect: (days: number) => void;
}

export default function TimePeriodFilter({ selected, onSelect }: TimePeriodFilterProps) {
  return (
    <select
      value={selected}
      onChange={(e) => onSelect(Number(e.target.value))}
      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    >
      <option value={1}>Siste 24 timer</option>
      <option value={2}>Siste 2 dager</option>
      <option value={7}>Siste 7 dager</option>
      <option value={30}>Siste 30 dager</option>
      <option value={0}>Alle</option>
    </select>
  );
}
