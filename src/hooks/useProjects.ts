import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Project } from '@/types/project';

const fetchProjects = async (): Promise<Project[]> => {
  const res = await fetch('/api/projects');
  if (!res.ok) {
    throw new Error('Failed to fetch projects');
  }
  return res.json();
};

const createProject = async (newProject: Omit<Project, 'id' | 'created_at' | 'updated_at' | 'user_id'>): Promise<Project> => {
  const res = await fetch('/api/projects', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newProject),
  });
  if (!res.ok) {
    throw new Error('Failed to create project');
  }
  return res.json();
};

const updateProject = async (updatedProject: Project): Promise<Project> => {
  const res = await fetch(`/api/projects/${updatedProject.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedProject),
  });
  if (!res.ok) {
    throw new Error('Failed to update project');
  }
  return res.json();
};

const deleteProject = async (projectId: string): Promise<void> => {
  const res = await fetch(`/api/projects/${projectId}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    throw new Error('Failed to delete project');
  }
};

export const useProjects = () => {
  const queryClient = useQueryClient();

  const { data: projects, isLoading, isError } = useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: fetchProjects,
  });

  const createProjectMutation = useMutation<Project, Error, Omit<Project, 'id' | 'created_at' | 'updated_at' | 'user_id'>>({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });

  const updateProjectMutation = useMutation<Project, Error, Project>({
    mutationFn: updateProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });

  const deleteProjectMutation = useMutation<void, Error, string>({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });

  return {
    projects,
    isLoading,
    isError,
    createProject: createProjectMutation.mutate,
    updateProject: updateProjectMutation.mutate,
    deleteProject: deleteProjectMutation.mutate,
  };
};