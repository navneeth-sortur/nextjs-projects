"use client";

import { useState } from "react";
import { Resource } from "@/types/resource";
import { faviconFromUrl } from "@/lib/utils";
import { useResources } from "@/context/ResourcesContext";

export default function ResourceCard({ item }: { item: Resource }) {
  const { updateResource, deleteResource } = useResources();
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(item.title);
  const [url, setUrl] = useState(item.url);
  const [note, setNote] = useState(item.note ?? "");
  const [tags, setTags] = useState(item.tags.join(", "));

  function save() {
    updateResource(item.id, {
      title,
      url,
      note,
      tags: tags.split(",")
    });
    setEditing(false);
  }

  const ico = faviconFromUrl(item.url);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border bg-white p-4 shadow-sm">
      {/* VIEW MODE */}
      {!editing && (
        <>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              {ico && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={ico}
                  alt=""
                  className="h-5 w-5 rounded-sm"
                  onError={e => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="line-clamp-1 font-medium hover:underline"
                title={item.title}
              >
                {item.title}
              </a>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(true)}
                className="cursor-pointer rounded-lg border px-3 py-1 text-sm hover:bg-gray-50"
              >
                Edit
              </button>
              <button
                onClick={() => deleteResource(item.id)}
                className="cursor-pointer rounded-lg border px-3 py-1 text-sm text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </div>

          {item.note && <p className="text-sm text-gray-600">{item.note}</p>}

          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.tags.map(t => (
                <span
                  key={t}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </>
      )}

      {/* EDIT MODE */}
      {editing && (
        <div className="grid gap-3">
          <input
            className="rounded-lg border px-3 py-2 focus:ring"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <input
            className="rounded-lg border px-3 py-2 focus:ring"
            value={url}
            onChange={e => setUrl(e.target.value)}
            inputMode="url"
          />
          <input
            className="rounded-lg border px-3 py-2 focus:ring"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Note"
          />
          <input
            className="rounded-lg border px-3 py-2 focus:ring"
            value={tags}
            onChange={e => setTags(e.target.value)}
            placeholder="react, nextjs"
          />

          <div className="flex gap-2">
            <button
              onClick={save}
              className="cursor-pointer rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-black"
            >
              Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="cursor-pointer rounded-lg border px-4 py-2 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
