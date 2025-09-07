"use client";

import { useMemo, useState } from "react";
import { useResources } from "@/context/ResourcesContext";
import AddResourceForm from "@/components/AddResourceForm";
import SearchBar from "@/components/SearchBar";
import TagFilter from "@/components/TagFilter";
import ResourceCard from "@/components/ResourceCard";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/ui/Button";

export default function DashboardPage() {
  const { resources, clearAll } = useResources();
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const r of resources) r.tags.forEach(t => set.add(t));
    return Array.from(set).sort();
  }, [resources]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources
      .filter(r => (selectedTag ? r.tags.includes(selectedTag) : true))
      .filter(r =>
        q.length === 0
          ? true
          : r.title.toLowerCase().includes(q) ||
            r.url.toLowerCase().includes(q) ||
            (r.note ?? "").toLowerCase().includes(q)
      )
      .sort((a, b) =>
        (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt)
      );
  }, [resources, query, selectedTag]);

  return (
    <main className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <Button
          variant="danger"
          onClick={clearAll}
          title="Remove all resources (local only)"
          className="text-sm cursor-pointer"
        >
          Clear All
        </Button>
      </div>

      <AddResourceForm />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <SearchBar value={query} onChange={setQuery} />
        </div>
        <div className="md:col-span-1">
          <TagFilter
            tags={allTags}
            selected={selectedTag}
            onSelect={setSelectedTag}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map(item => (
            <ResourceCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </main>
  );
}
