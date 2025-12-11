"use client";

import React from "react";
import { Task, TaskStatus } from "@/app/types";
import { Button, Card } from "@/app/components";

interface TaskCardProps {
  task: Task;
  onStatusChange: (status: TaskStatus) => void;
  onEdit: () => void;
  onDelete: () => void;
}

const statusColors: Record<TaskStatus, { bg: string; text: string }> = {
  todo: { bg: "bg-gray-100 dark:bg-gray-800", text: "text-gray-800 dark:text-gray-200" },
  "in-progress": { bg: "bg-blue-100 dark:bg-blue-900", text: "text-blue-800 dark:text-blue-200" },
  done: { bg: "bg-green-100 dark:bg-green-900", text: "text-green-800 dark:text-green-200" },
};

const priorityColors: Record<string, string> = {
  low: "text-gray-500",
  medium: "text-orange-500",
  high: "text-red-500",
};

const statusOptions: Array<{ value: TaskStatus; label: string }> = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

export const TaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange, onEdit, onDelete }) => {
  const statusColor = statusColors[task.status];
  const priorityColor = priorityColors[task.priority || "medium"];

  return (
    <Card className="bg-gray-50 dark:bg-gray-800">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{task.title}</h3>
          {task.description && <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{task.description}</p>}
          <div className="flex items-center gap-2">
            <span className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded ${statusColor.bg} ${statusColor.text}`}>
              {task.status.replace("-", " ")}
            </span>
            {task.priority && <span className={`text-xs font-medium ${priorityColor}`}>Priority: {task.priority}</span>}
          </div>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(e.target.value as TaskStatus)}
          className="flex-1 min-w-32 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Button variant="secondary" size="sm" onClick={onEdit}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={onDelete}>
          Delete
        </Button>
      </div>
    </Card>
  );
};
