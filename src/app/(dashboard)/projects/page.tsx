"use client";
import React from 'react';
import { useProjects } from '@/hooks/useProjects';
import ProjectList from '@/components/projects/ProjectList';
import ProjectForm from '@/components/projects/ProjectForm';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const ProjectsPage = () => {
  const { projects, isLoading, isError, createProject } = useProjects();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return <div className="text-red-500">Failed to load projects.</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-text-primary">Create New Project</h2>
        <ProjectForm onSubmit={createProject} />
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-text-primary">Existing Projects</h2>
        {projects && <ProjectList projects={projects} />}
      </div>
    </div>
  );
};

export default ProjectsPage;