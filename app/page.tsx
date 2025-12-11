"use client";

import React, { useState } from "react";
import { useProjects } from "@/app/context/ProjectContext";
import { Modal, Button } from "@/app/components";
import { ProjectForm } from "@/app/components/ProjectForm";
import { ProjectCard } from "@/app/components/ProjectCard";

export default function Home() {
  const { projects, addProject, updateProject, deleteProject } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<string | null>(null);

  const handleAddProject = (data: { name: string; description?: string }) => {
    addProject({ name: data.name, description: data.description, tasks: [] });
    setIsModalOpen(false);
  };

  const handleEditProject = (projectId: string, data: { name: string; description?: string }) => {
    updateProject(projectId, { name: data.name, description: data.description });
    setEditingProject(null);
  };

  const handleDeleteProject = (projectId: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteProject(projectId);
    }
  };

  const projectToEdit = editingProject ? projects.find((p) => p.id === editingProject) : undefined;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Project Management</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Manage all your projects and tasks</p>
            </div>
            <Button onClick={() => setIsModalOpen(true)} size="lg">
              New Project
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m0 0h6M6 12a6 6 0 11-12 0 6 6 0 0112 0z" />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No projects yet</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by creating your first project.</p>
            <Button onClick={() => setIsModalOpen(true)} className="mt-4">
              Create Project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={() => setEditingProject(project.id)}
                onDelete={() => handleDeleteProject(project.id)}
              />
            ))}
          </div>
        )}
      </main>

      <Modal
        isOpen={isModalOpen || !!editingProject}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProject(null);
        }}
        title={editingProject ? "Edit Project" : "Create New Project"}
      >
        <ProjectForm
          onSubmit={(data) => {
            if (editingProject) {
              handleEditProject(editingProject, data);
            } else {
              handleAddProject(data);
            }
          }}
          initialData={projectToEdit}
        />
      </Modal>
    </div>
  );
}
