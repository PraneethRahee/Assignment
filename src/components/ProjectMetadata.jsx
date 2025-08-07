import { useState } from 'react';
import { Users, Clock, Target, Calendar,Tag } from 'lucide-react';
import StatusDropdown from './StatusDropdown';
import PriorityDropdown from './PriorityDropdown';
import AssigneeDropdown from './AssigneeDropdown';
import DatePickerModal from './DatePickerModal';

export default function ProjectMetadata({ 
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
  const [activeModal, setActiveModal] = useState(null);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <StatusDropdown 
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          statusIcon={statusIcon}
          setStatusIcon={setStatusIcon}
          activeModal={activeModal}
          setActiveModal={setActiveModal}
        />

        <PriorityDropdown
          selectedPriority={selectedPriority}
          setSelectedPriority={setSelectedPriority}
          priorityIcon={priorityIcon}
          setPriorityIcon={setPriorityIcon}
          activeModal={activeModal}
          setActiveModal={setActiveModal}
        />

        <AssigneeDropdown
          selectedAssignee={selectedAssignee}
          setSelectedAssignee={setSelectedAssignee}
          activeModal={activeModal}
          setActiveModal={setActiveModal}
        />

        <button className="px-3 py-1 text-sm rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 flex items-center space-x-2 h-8">
          <Users className="w-4 h-4" />
          <span>Members</span>
        </button>

        <div className="relative">
          <button
            className="px-3 py-1 text-sm rounded-md border border-green-500 bg-green-50 text-green-700 flex items-center space-x-2 h-8"
            onClick={() => setActiveModal(activeModal === 'start' ? null : 'start')}
          >
            <Clock className="w-4 h-4" />
            <span>{startDate || 'Start'}</span>
          </button>
          
          {activeModal === 'start' && (
            <DatePickerModal 
              activeModal={activeModal}
              setActiveModal={setActiveModal}
              type="start"
              selectedDate={startDate}
              onDateChange={setStartDate}
            />
          )}
        </div>

        <div className="relative">
          <button
            className="px-3 py-1 text-sm rounded-md border border-green-500 bg-green-50 text-green-700 flex items-center space-x-2 h-8"
            onClick={() => setActiveModal(activeModal === 'target' ? null : 'target')}
          >
            <Target className="w-4 h-4" />
            <span>{targetDate || 'Target'}</span>
          </button>
          
          {activeModal === 'target' && (
            <DatePickerModal 
              activeModal={activeModal}
              setActiveModal={setActiveModal}
              type="target"
              selectedDate={targetDate}
              onDateChange={setTargetDate}
            />
          )}
        </div>

        <button className="px-3 py-1 text-sm rounded-md border border-green-500 bg-green-50 text-green-700 flex items-center space-x-2 h-8">
          <Tag className="w-4 h-4" />
          <span>Label</span>
        </button>
      </div>
    </>
  );
}
