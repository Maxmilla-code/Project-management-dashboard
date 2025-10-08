"use client"
import React, { useState } from 'react';
import { Project } from '@/types/project';

interface ProjectFormProps {
  onSubmit: (project: Omit<Project, 'id' | 'created_at' | 'updated_at' | 'user_id'>) => void;
  initialData?: Project;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onSubmit, initialData }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [status, setStatus] = useState<'active' | 'completed' | 'on_hold'>(initialData?.status || 'active');
  const [startDate, setStartDate] = useState(initialData?.start_date || '');
  const [endDate, setEndDate] = useState(initialData?.end_date || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      description,
      status,
      start_date: startDate,
      end_date: endDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-surface-light rounded-lg">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text-primary">
          Project Name
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full rounded-md bg-surface border-border shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
          required
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-text-primary">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full rounded-md bg-surface border-border shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
        />
      </div>
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-text-primary">
          Status
        </label>
        <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as 'active' | 'completed' | 'on_hold')}
            className="mt-1 block w-full rounded-md bg-surface border-border shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
        >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="on_hold">On Hold</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
            <label htmlFor="start_date" className="block text-sm font-medium text-text-primary">
            Start Date
            </label>
            <input
            type="date"
            id="start_date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="mt-1 block w-full rounded-md bg-surface border-border shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
            />
        </div>
        <div>
            <label htmlFor="end_date" className="block text-sm font-medium text-text-primary">
            End Date
            </label>
            <input
            type="date"
            id="end_date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="mt-1 block w-full rounded-md bg-surface border-border shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
            />
        </div>
      </div>
      <button
        type="submit"
        className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
      >
        {initialData ? 'Update Project' : 'Create Project'}
      </button>
    </form>
  );
};

export default ProjectForm;