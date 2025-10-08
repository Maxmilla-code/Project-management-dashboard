import { Project } from '@/types/project';
import React from 'react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-green-500';
      case 'on_hold':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-surface-light p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-text-primary">{project.name}</h3>
        <span className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${getStatusClass(project.status)}`}>
          {project.status}
        </span>
      </div>
      <p className="text-sm text-text-secondary mb-4">{project.description}</p>
      <div className="flex justify-between text-xs text-text-secondary">
        <span>Start Date: {project.start_date}</span>
        <span>End Date: {project.end_date}</span>
      </div>
    </div>
  );
};

export default ProjectCard;