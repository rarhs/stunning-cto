"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useProjects } from "@/app/context/ProjectContext";
import { Modal, Button } from "@/app/components";
import { TaskForm } from "@/app/components/TaskForm";
import { TaskCard } from "@/app/components/TaskCard";
import { TaskStatus } from "@/app/types";

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProjectDetails({ params }: PageProps) {
  const { projects, deleteTask, updateTask, addTask } = useProjects();
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project not found</h1>
          <Link href="/">
            <Button>Back to Projects</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddTask = (data: { title: string; description?: string; status: TaskStatus; priority?: string }) => {
    addTask(project.id, {
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority as "low" | "medium" | "high" | undefined,
    });
    setIsAddTaskModalOpen(false);
  };

  const handleEditTask = (taskId: string, data: { title: string; description?: string; status: TaskStatus; priority?: string }) => {
    updateTask(project.id, taskId, {
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority as "low" | "medium" | "high" | undefined,
    });
    setEditingTaskId(null);
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(project.id, taskId);
    }
  };

  const handleStatusChange = (taskId: string, status: TaskStatus) => {
    updateTask(project.id, taskId, { status });
  };

  const editingTask = editingTaskId ? project.tasks.find((t) => t.id === editingTaskId) : undefined;

  const todoTasks = project.tasks.filter((t) => t.status === "todo");
  const inProgressTasks = project.tasks.filter((t) => t.status === "in-progress");
  const doneTasks = project.tasks.filter((t) => t.status === "done");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="secondary">← Back</Button>
            </Link>
            <Button onClick={() => setIsAddTaskModalOpen(true)} size="lg">
              New Task
            </Button>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{project.name}</h1>
            {project.description && <p className="text-gray-600 dark:text-gray-400 mt-2">{project.description}</p>}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {project.tasks.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No tasks yet</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Create your first task to get started.</p>
            <Button onClick={() => setIsAddTaskModalOpen(true)} className="mt-4">
              Create Task
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">To Do</h2>
                <span className="inline-block bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-2.5 py-0.5 rounded-full text-xs font-medium">
                  {todoTasks.length}
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {todoTasks.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">No tasks</p>
                ) : (
                  todoTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={(status) => handleStatusChange(task.id, status)}
                      onEdit={() => setEditingTaskId(task.id)}
                      onDelete={() => handleDeleteTask(task.id)}
                    />
                  ))
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">In Progress</h2>
                <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2.5 py-0.5 rounded-full text-xs font-medium">
                  {inProgressTasks.length}
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {inProgressTasks.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">No tasks</p>
                ) : (
                  inProgressTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={(status) => handleStatusChange(task.id, status)}
                      onEdit={() => setEditingTaskId(task.id)}
                      onDelete={() => handleDeleteTask(task.id)}
                    />
                  ))
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Done</h2>
                <span className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2.5 py-0.5 rounded-full text-xs font-medium">
                  {doneTasks.length}
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {doneTasks.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">No tasks</p>
                ) : (
                  doneTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={(status) => handleStatusChange(task.id, status)}
                      onEdit={() => setEditingTaskId(task.id)}
                      onDelete={() => handleDeleteTask(task.id)}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Modal
        isOpen={isAddTaskModalOpen || !!editingTaskId}
        onClose={() => {
          setIsAddTaskModalOpen(false);
          setEditingTaskId(null);
        }}
        title={editingTaskId ? "Edit Task" : "Create New Task"}
      >
        <TaskForm
          onSubmit={(data) => {
            if (editingTaskId) {
              handleEditTask(editingTaskId, data);
            } else {
              handleAddTask(data);
            }
          }}
          initialData={editingTask}
        />
      </Modal>
    </div>
  );
}
