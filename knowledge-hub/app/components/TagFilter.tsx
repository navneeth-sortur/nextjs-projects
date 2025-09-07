"use client";

export default function TagFilter({
  tags,
  selected,
  onSelect
}: {
  tags: string[];
  selected: string | null;
  onSelect: (t: string | null) => void;
}) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`cursor-pointer rounded-full px-3 py-1 text-sm ${
          selected === null
            ? "bg-gray-900 text-white"
            : "border hover:bg-gray-50"
        }`}
      >
        All
      </button>
      {tags.map(t => (
        <button
          key={t}
          onClick={() => onSelect(t)}
          className={`cursor-pointer rounded-full px-3 py-1 text-sm ${
            selected === t
              ? "bg-gray-900 text-white"
              : "border hover:bg-gray-50"
          }`}
        >
          #{t}
        </button>
      ))}
    </div>
  );
}
