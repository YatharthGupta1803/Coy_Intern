"use client";

import type { Item } from "@/lib/types";

interface ItemCardProps {
  item: Item;
  onStatusToggle?: (id: string, status: Item["status"]) => void;
  onDelete?: (id: string) => void;
}

const statusColors: Record<Item["status"], string> = {
  active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  completed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  archived: "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400",
};

export default function ItemCard({ item, onStatusToggle, onDelete }: ItemCardProps) {
  return (
    <div className="group rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3
            className={`font-medium ${item.status === "completed"
                ? "text-zinc-400 line-through dark:text-zinc-500"
                : "text-zinc-900 dark:text-zinc-100"
              }`}
          >
            {item.title}
          </h3>
          {item.description && (
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
              {item.description}
            </p>
          )}
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[item.status]}`}
        >
          {item.status}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <time className="text-xs text-zinc-400">
          {new Date(item.createdAt).toLocaleDateString()}
        </time>
        <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          {onStatusToggle && (
            <button
              onClick={() =>
                onStatusToggle(
                  item.id,
                  item.status === "completed" ? "active" : "completed"
                )
              }
              className="rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              {item.status === "completed" ? "Reopen" : "Complete"}
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(item.id)}
              className="rounded-lg px-2.5 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

