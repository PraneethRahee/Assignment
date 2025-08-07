import { useState } from 'react';
import { Plus, Calendar, Users, Clock, Target } from 'lucide-react';
import ProjectCreationModal from './ProjectCreationModal';

export default function ProjectList({ projects, onCreateProject, onSelectProject }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newlyCreatedId, setNewlyCreatedId] = useState(null);

  const handleCreateProject = (project) => {
    onCreateProject(project);
    setIsModalOpen(false); 
    setNewlyCreatedId(project.id);
    
    
    setTimeout(() => {
      setNewlyCreatedId(null);
    }, 10000);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Done': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Backlog': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-1">Manage your projects and track progress</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>
      
      {projects.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
          <p className="text-gray-600 mb-6">Create your first project to get started</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Project</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className={`bg-white rounded-lg border p-6 hover:shadow-md transition-all cursor-pointer ${
            newlyCreatedId === project.id 
            ? 'border-blue-500 shadow-lg bg-blue-50' : 'border-gray-200'}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 bg-orange-500 rounded flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {project.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex space-x-2">
                {newlyCreatedId === project.id && (
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    New
                  </span>
                  )}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                  {project.status}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                  {project.priority}
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name}</h3>
              
              {project.summary && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.summary}</p>
              )}

              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-500">
                  <Users className="w-4 h-4 mr-2" />
                  <span>{project.assignee}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>Started {project.startDate}</span>
                </div>
                
                {project.targetDate !== 'Not set' && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Target className="w-4 h-4 mr-2" />
                    <span>Due {project.targetDate}</span>
                  </div>
                )}
              </div>

              {project.milestones && project.milestones.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{project.milestones.length} milestone{project.milestones.length !== 1 ? 's' : ''}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ProjectCreationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCreateProject={handleCreateProject}
      />
    </div>
  );
} 