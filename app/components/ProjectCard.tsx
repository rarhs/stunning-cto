"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/app/types";
import { Button, Card } from "@/app/components";

interface ProjectCardProps {
  project: Project;
  onEdit: () => void;
  onDelete: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete }) => {
  const todoCount = project.tasks.filter((t) => t.status === "todo").length;
  const inProgressCount = project.tasks.filter((t) => t.status === "in-progress").length;
  const doneCount = project.tasks.filter((t) => t.status === "done").length;

  return (
    <Card hover className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{project.name}</h2>
        {project.description && <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{project.description}</p>}

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-gray-100 dark:bg-gray-800 rounded p-2 text-center">
            <div className="text-lg font-semibold text-gray-900 dark:text-white">{todoCount}</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">To Do</div>
          </div>
          <div className="bg-blue-100 dark:bg-blue-900 rounded p-2 text-center">
            <div className="text-lg font-semibold text-blue-900 dark:text-blue-200">{inProgressCount}</div>
            <div className="text-xs text-blue-700 dark:text-blue-300">In Progress</div>
          </div>
          <div className="bg-green-100 dark:bg-green-900 rounded p-2 text-center">
            <div className="text-lg font-semibold text-green-900 dark:text-green-200">{doneCount}</div>
            <div className="text-xs text-green-700 dark:text-green-300">Done</div>
          </div>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
          Total tasks: {project.tasks.length}
        </p>
      </div>

      <div className="flex gap-2">
        <Link href={`/projects/${project.id}`} className="flex-1">
          <Button className="w-full" variant="primary">
            View Details
          </Button>
        </Link>
        <Button variant="secondary" onClick={onEdit}>
          Edit
        </Button>
        <Button variant="danger" onClick={onDelete}>
          Delete
        </Button>
      </div>
    </Card>
  );
};
