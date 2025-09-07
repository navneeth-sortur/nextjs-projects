"use client";

import { FormEvent, useState } from "react";
import { useResources } from "@/context/ResourcesContext";
import FormField from "./FormField";
import Alert from "./Alert";

export default function AddResourceForm() {
  const { addResource } = useResources();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [note, setNote] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  function resetForm() {
    setTitle("");
    setUrl("");
    setNote("");
    setTags("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setOkMsg(null);

    const res = addResource({
      title,
      url,
      note,
      tags: tags.split(",")
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    setOkMsg("Saved!");
    resetForm();
    setTimeout(() => setOkMsg(null), 1200);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border bg-white p-4 shadow-sm"
    >
      <div className="mb-3 grid gap-3 md:grid-cols-2">
        <FormField
          label="Title *"
          value={title}
          onChange={setTitle}
          placeholder="Awesome article"
          required
        />
        <FormField
          label="URL *"
          value={url}
          onChange={setUrl}
          placeholder="https://example.com/post"
          required
          type="url"
          inputMode="url"
        />
      </div>

      <div className="mb-3 grid gap-3 md:grid-cols-2">
        <FormField
          label="Tags (comma separated)"
          value={tags}
          onChange={setTags}
          placeholder="react, nextjs, tailwind"
        />
        <FormField
          label="Note"
          value={note}
          onChange={setNote}
          placeholder="Why is this link useful?"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-gray-900 px-4 py-2 text-white hover:bg-black"
        >
          Add
        </button>
        {error && <Alert message={error} type="error" />}
        {okMsg && <Alert message={okMsg} type="success" />}
      </div>
    </form>
  );
}
