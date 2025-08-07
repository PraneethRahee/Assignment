import { Box, Users, Clock, Target, Calendar, ArrowLeft } from 'lucide-react';
import MilestonesList from './MilestonesList';

export default function ProjectDisplay({ project, onBack }) {
  if (!project) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm border">
      {onBack && (
        <div className="mb-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>
        </div>
      )}


      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
          <Box className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <p className="text-sm text-gray-600">Project · Created {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      
      {project.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Summary</h2>
          <p className="text-gray-700 leading-relaxed">{project.summary}</p>
        </div>
      )}
      
      {project.description && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
          <p className="text-gray-700 leading-relaxed">{project.description}</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-4 h-4 rounded bg-orange-500 flex items-center justify-center">
              <span className="text-xs text-white">○</span>
            </div>
            <span className="text-sm font-medium text-gray-700">Status</span>
          </div>
          <p className="text-sm text-gray-600">{project.status}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-sm">---</span>
            <span className="text-sm font-medium text-gray-700">Priority</span>
          </div>
          <p className="text-sm text-gray-600">{project.priority}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Start Date</span>
          </div>
          <p className="text-sm text-gray-600">{project.startDate}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Target Date</span>
          </div>
          <p className="text-sm text-gray-600">{project.targetDate}</p>
        </div>
      </div>

      
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <Users className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Team Members</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-sm">👤</span>
          </div>
          <span className="text-sm text-gray-700">{project.assignee || 'ni.indan Project lead'}</span>
        </div>
      </div>

      
      {project.milestones && project.milestones.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <Calendar className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Milestones</span>
          </div>
          <MilestonesList milestones={project.milestones} />
        </div>
      )}
    </div>
  );
}