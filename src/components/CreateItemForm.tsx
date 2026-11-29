"use client";

import { useState } from "react";

interface CreateItemFormProps {
  onSubmit: (data: { title: string; description: string }) => void;
  disabled?: boolean;
}

export default function CreateItemForm({ onSubmit, disabled }: CreateItemFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expanded, setExpanded] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), description: description.trim() });
    setTitle("");
    setDescription("");
    setExpanded(false);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onFocus={() => setExpanded(true)}
        placeholder="Add a new item…"
        disabled={disabled}
        className="w-full bg-transparent text-sm font-medium text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
      />

      {expanded && (
        <>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            rows={2}
            disabled={disabled}
            className="mt-3 w-full resize-none bg-transparent text-sm text-zinc-600 placeholder-zinc-400 outline-none dark:text-zinc-300 dark:placeholder-zinc-500"
          />
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setTitle("");
                setDescription("");
              }}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || disabled}
              className="rounded-lg bg-zinc-900 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Create
            </button>
          </div>
        </>
      )}
    </form>
  );
}

