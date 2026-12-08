"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function ConvexTasks() {
  const tasks = useQuery(api.tasks.get);

  if (tasks === undefined) {
    return <p role="status">Loading sample tasks…</p>;
  }

  if (tasks.length === 0) {
    return <p>No sample tasks yet.</p>;
  }

  return (
    <ul className="divide-y divide-border">
      {tasks.map((task) => (
        <li
          key={task._id}
          className="flex items-center justify-between gap-4 py-3"
        >
          <span>{task.text}</span>
          <span className="shrink-0 text-sm text-muted-foreground">
            {task.isCompleted ? "Done" : "To do"}
          </span>
        </li>
      ))}
    </ul>
  );
}
