'use client';

interface TopicFilterProps {
  topics: { id: string; label: string }[];
  selected: string;
  onSelect: (topicId: string) => void;
}

export default function TopicFilter({ topics, selected, onSelect }: TopicFilterProps) {
  return (
    <select
      value={selected}
      onChange={(e) => onSelect(e.target.value)}
      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    >
      <option value="alle">Alle temaer</option>
      {topics.map((topic) => (
        <option key={topic.id} value={topic.id}>
          {topic.label}
        </option>
      ))}
    </select>
  );
}
