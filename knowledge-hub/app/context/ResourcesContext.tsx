"use client";

import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Resource } from "@/types/resource";
import { isValidUrl, normalizeTags, nowIso } from "@/lib/utils";

type CreateResourceInput = {
  title: string;
  url: string;
  note?: string;
  tags: string[];
};

type UpdateResourcePatch = Partial<Omit<Resource, "id" | "createdAt">>;

type Ctx = {
  resources: Resource[];
  addResource: (
    input: CreateResourceInput
  ) => { ok: true } | { ok: false; error: string };
  updateResource: (id: string, patch: UpdateResourcePatch) => void;
  deleteResource: (id: string) => void;
  clearAll: () => void;
};

const ResourcesContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "kh_resources_v1";

export function ResourcesProvider({ children }: { children: React.ReactNode }) {
  const [resources, setResources] = useLocalStorage<Resource[]>(
    STORAGE_KEY,
    []
  );

  function addResource(
    input: CreateResourceInput
  ): { ok: true } | { ok: false; error: string } {
    const title = input.title?.trim();
    const url = input.url?.trim();

    if (!title) return { ok: false, error: "Title is required." };
    if (!url) return { ok: false, error: "URL is required." };
    if (!isValidUrl(url))
      return { ok: false, error: "Please enter a valid URL (https://...)." };

    const tags = normalizeTags(input.tags);
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`;
    const now = nowIso();

    setResources(prev => [
      ...prev,
      {
        id,
        title,
        url,
        note: input.note?.trim() || "",
        tags,
        createdAt: now,
        updatedAt: now
      }
    ]);

    return { ok: true };
  }

  function updateResource(id: string, patch: UpdateResourcePatch) {
    setResources(prev =>
      prev.map(r =>
        r.id === id
          ? {
              ...r,
              ...patch,
              title: patch.title?.trim() ?? r.title,
              url: patch.url?.trim() ?? r.url,
              note: patch.note?.trim() ?? r.note,
              tags: patch.tags ? normalizeTags(patch.tags) : r.tags,
              updatedAt: nowIso()
            }
          : r
      )
    );
  }

  function deleteResource(id: string) {
    setResources(prev => prev.filter(r => r.id !== id));
  }

  function clearAll() {
    setResources([]);
  }

  const value = useMemo<Ctx>(
    () => ({
      resources,
      addResource,
      updateResource,
      deleteResource,
      clearAll
    }),
    [resources]
  );

  return (
    <ResourcesContext.Provider value={value}>
      {children}
    </ResourcesContext.Provider>
  );
}

export function useResources() {
  const ctx = useContext(ResourcesContext);
  if (!ctx)
    throw new Error("useResources must be used within <ResourcesProvider>");
  return ctx;
}
