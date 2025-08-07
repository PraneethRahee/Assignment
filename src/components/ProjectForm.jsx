import { useState } from 'react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Plus } from 'lucide-react';
import ProjectMetadata from './ProjectMetadata';
import MilestoneCreationModal from './MilestoneCreationModal';
import MilestonesList from './MilestonesList';

export default function ProjectForm({ 
  projectName, 
  setProjectName, 
  projectSummary, 
  setProjectSummary, 
  projectDescription, 
  setProjectDescription,
  milestones,
  setMilestones,
  selectedStatus,
  setSelectedStatus,
  selectedPriority,
  setSelectedPriority,
  selectedAssignee,
  setSelectedAssignee,
  startDate,
  setStartDate,
  targetDate,
  setTargetDate,
  statusIcon,
  setStatusIcon,
  priorityIcon,
  setPriorityIcon
}) {
  const [isMilestoneModalOpen, setIsMilestoneModalOpen] = useState(false);

  const handleCreateMilestone = (milestone) => {
    setMilestones(prev => [...prev, milestone]);
  };

  return (
    <>
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Project Name
        </label>
        <Input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="Enter project name..."
          className="text-lg px-4 h-12"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Short summary
        </label>
        <Input
          value={projectSummary}
          onChange={(e) => setProjectSummary(e.target.value)}
          placeholder="Add a short summary..."
          className="px-4 h-10"
        />
      </div>

      <ProjectMetadata 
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
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Description
        </label>
        <Textarea
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Write a description, a project brief, or collect ideas..."
          className="min-h-[120px] resize-none"
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Milestones</span>
          <div className="relative">
            <button
              onClick={() => setIsMilestoneModalOpen(true)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <MilestonesList milestones={milestones} />
      </div>

      <MilestoneCreationModal 
        isOpen={isMilestoneModalOpen}
        onClose={() => setIsMilestoneModalOpen(false)}
        onCreateMilestone={handleCreateMilestone}
      />
    </>
  );
}
