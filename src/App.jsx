import { useState } from 'react';
import { Plus } from 'lucide-react';
import ProjectCreationModal from './components/ProjectCreationModal';
import ProjectDisplay from './components/ProjectDisplay';
import ProjectList from './components/ProjectList';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCreateProject = (project) => {
    setProjects(prevProjects => [...prevProjects, project]);
  };

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="flex items-center space-x-1">
                <span className="w-6 h-6 bg-orange-500 rounded text-white text-xs flex items-center justify-center font-semibold">S</span>
                <span className="font-medium text-gray-900">STU</span>
              </span>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Project Dashboard</span>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setSelectedProject(null)}
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Back to Home
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>New Project</span>
              </button>
            </div>
          </nav>
        </header>

        <main className="max-w-6xl mx-auto p-6">
          <ProjectDisplay 
            project={selectedProject} 
            onBack={() => setSelectedProject(null)}
          />
        </main>

        <ProjectCreationModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onCreateProject={handleCreateProject}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {projects.length === 0 ? (
        <main className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Project</span>
            </button>
          </div>
        </main>
      ) : (

        <main>
          <ProjectList 
            projects={projects}
            onCreateProject={handleCreateProject}
            onSelectProject={setSelectedProject}
          />
        </main>
      )}
      
      {projects.length === 0 && (
        <ProjectCreationModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onCreateProject={handleCreateProject}
        />
      )}
    </div>
  );
}
