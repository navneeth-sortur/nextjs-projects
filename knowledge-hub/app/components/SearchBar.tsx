"use client";

export default function SearchBar({
  value,
  onChange
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      className="w-full rounded-xl border px-4 py-2 outline-none focus:ring"
      placeholder="Search by title, url, or note..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}
