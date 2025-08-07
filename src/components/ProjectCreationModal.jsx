import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Box } from 'lucide-react';
import ProjectForm from './ProjectForm';

export default function ProjectCreationModal({ isOpen, onClose, onCreateProject }) {
  const [projectName, setProjectName] = useState('');
  const [projectSummary, setProjectSummary] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [milestones, setMilestones] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('Backlog');
  const [selectedPriority, setSelectedPriority] = useState('No priority');
  const [selectedAssignee, setSelectedAssignee] = useState('ni.indan Project lead');
  const [startDate, setStartDate] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [statusIcon, setStatusIcon] = useState('○');
  const [priorityIcon, setPriorityIcon] = useState('---');

  const handleCreateProject = () => {
    if (projectName.trim()) {
      const project = {
        id: Date.now().toString(),
        name: projectName,
        summary: projectSummary,
        description: projectDescription,
        milestones: milestones,
        status: selectedStatus,
        priority: selectedPriority,
        startDate: startDate || new Date().toLocaleDateString(),
        targetDate: targetDate || 'Not set',
        assignee: selectedAssignee,
        createdAt: new Date().toISOString()
      };
      onCreateProject(project);
      setProjectName('');
      setProjectSummary('');
      setProjectDescription('');
      setMilestones([]);
      setSelectedStatus('Backlog');
      setSelectedPriority('No priority');
      setSelectedAssignee('ni.indan Project lead');
      setStartDate('');
      setTargetDate('');
      setStatusIcon('○');
      setPriorityIcon('---');
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[80%] max-h-[90vh] h-[90vh] overflow-y-auto bg-white border border-gray-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-gray-900">
            <div className="w-4 h-4 bg-orange-500 rounded flex items-center justify-center">
              <Box className="w-2 h-2 text-white" />
            </div>
            <span className="text-sm text-gray-600">STU</span>
            <span className="text-sm text-gray-400">›</span>
            <span className="text-sm font-medium text-gray-900">New project</span>
          </DialogTitle>
          <DialogDescription className="sr-only">
            Create a new project with details, milestones, and team assignments
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
            <div className="w-6 h-6 bg-gray-400 rounded"></div>
          </div>

          <ProjectForm 
            projectName={projectName}
            setProjectName={setProjectName}
            projectSummary={projectSummary}
            setProjectSummary={setProjectSummary}
            projectDescription={projectDescription}
            setProjectDescription={setProjectDescription}
            milestones={milestones}
            setMilestones={setMilestones}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            selectedPriority={selectedPriority}
            setSelectedPriority={setSelectedPriority}
            selectedAssignee={selectedAssignee}
            setSelectedAssignee={setSelectedAssignee}
            startDate={startDate}
            setStartDate={setStartDate}
            targetDate={targetDate}
            setTargetDate={setTargetDate}
            statusIcon={statusIcon}
            setStatusIcon={setStatusIcon}
            priorityIcon={priorityIcon}
            setPriorityIcon={setPriorityIcon}
          />



          <div className="flex justify-end space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleCreateProject}
            >
              Create project
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
