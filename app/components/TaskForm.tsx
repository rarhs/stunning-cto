"use client";

import React, { useState } from "react";
import { Button, Input, Select } from "@/app/components";
import { Task, TaskStatus } from "@/app/types";

interface TaskFormProps {
  onSubmit: (data: { title: string; description?: string; status: TaskStatus; priority?: string }) => void;
  initialData?: Task;
  isLoading?: boolean;
}

const statusOptions = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

const priorityOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, initialData, isLoading = false }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [status, setStatus] = useState<TaskStatus>(initialData?.status || "todo");
  const [priority, setPriority] = useState(initialData?.priority || "medium");
  const [errors, setErrors] = useState<{ title?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { title?: string } = {};

    if (!title.trim()) {
      newErrors.title = "Task title is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      status,
      priority,
    });
    setTitle("");
    setDescription("");
    setStatus("todo");
    setPriority("medium");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title"
        error={errors.title}
        disabled={isLoading}
      />
      <div className="flex flex-col gap-2">
        <label htmlFor="description" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Description (Optional)
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description"
          disabled={isLoading}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows={2}
        />
      </div>
      <Select
        label="Status"
        options={statusOptions}
        value={status}
        onChange={(e) => setStatus(e.target.value as TaskStatus)}
        disabled={isLoading}
      />
      <Select
        label="Priority"
        options={priorityOptions}
        value={priority}
        onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
        disabled={isLoading}
      />
      <Button type="submit" disabled={isLoading}>
        {initialData ? "Update Task" : "Create Task"}
      </Button>
    </form>
  );
};
